const test = require('node:test');
const assert = require('node:assert');
const { makeClient, call, restore } = require('./helpers');

test.afterEach(restore);

test('sends the API key in the X-API-KEY header and acadId in the query string', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api._get('usage', { foo: 1 }, cb));

	assert.strictEqual(sent[0].headers['X-API-KEY'], 'secret-key');
	assert.deepStrictEqual(sent[0].params, { foo: '1', acadId: '123' });
	assert.strictEqual(sent[0].params.apikey, undefined);
	assert.strictEqual(sent[0].method, 'get');
	assert.strictEqual(sent[0].url, 'usage');
});

test('picks the base URL from env', () => {
	assert.strictEqual(makeClient().api.baseURL, 'https://api.schoox.com/v1');
	assert.strictEqual(
		makeClient(undefined, 'prod').api.baseURL,
		'https://api.schoox.com/v1',
	);
	assert.strictEqual(
		makeClient(undefined, 'stage').api.baseURL,
		'https://staging.schoox.com/api/v1',
	);
	assert.strictEqual(
		makeClient(undefined, 'https://example.test/v1').api.baseURL,
		'https://example.test/v1',
	);
});

test('every verb passes back response.data', async () => {
	const { api, sent } = makeClient({ id: 7 });

	assert.deepStrictEqual((await call((cb) => api._get('a', {}, cb))).body, {
		id: 7,
	});
	assert.deepStrictEqual(
		(await call((cb) => api._put('a', {}, { x: 1 }, cb))).body,
		{ id: 7 },
	);
	assert.deepStrictEqual(
		(await call((cb) => api._post('a', { q: 1 }, { x: 1 }, cb))).body,
		{ id: 7 },
	);
	assert.deepStrictEqual((await call((cb) => api._delete('a', {}, cb))).body, {
		id: 7,
	});

	assert.deepStrictEqual(
		sent.map((c) => c.method),
		['get', 'put', 'post', 'delete'],
	);
	assert.deepStrictEqual(sent[2].params, { q: '1', acadId: '123' });
	assert.deepStrictEqual(sent[2].data, { x: 1 });
	assert.strictEqual('data' in sent[0], false);
});

test('errors carry status, method, url and the plain-text message', async () => {
	const { api } = makeClient(() =>
		Promise.reject(
			Object.assign(new Error('Request failed with status code 429'), {
				response: { status: 429, data: 'Too many requests. Limit 2000.' },
			}),
		),
	);

	const { error, body } = await call((cb) => api._get('users', {}, cb));
	assert.ok(error instanceof Error);
	assert.strictEqual(error.status, 429);
	assert.strictEqual(error.method, 'GET');
	assert.strictEqual(error.url, 'users');
	assert.strictEqual(error.message, 'Too many requests. Limit 2000.');
	assert.deepStrictEqual(body, {});
});

test('network errors have no status', async () => {
	const { api } = makeClient(() => Promise.reject(new Error('socket hang up')));
	const { error } = await call((cb) => api._get('users', {}, cb));
	assert.strictEqual(error.status, undefined);
	assert.strictEqual(error.message, 'socket hang up');
});

test('does not log requests unless debug is on', async () => {
	const logged = [];
	const realLog = console.log;
	console.log = (...args) => logged.push(args.join(' '));

	try {
		await call((cb) => makeClient().api._get('usage', {}, cb));
		assert.strictEqual(logged.length, 0);

		await call((cb) =>
			makeClient(undefined, undefined, { debug: true }).api._get(
				'usage',
				{},
				cb,
			),
		);
		assert.deepStrictEqual(logged, ['GET: usage']);
	} finally {
		console.log = realLog;
	}
});
