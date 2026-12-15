// 3.1: Promises, the fetch-based client and the endpoint tables.
const test = require('node:test');
const assert = require('node:assert');
const Schoox = require('../api/schoox');
const { makeClient, call, check, restore } = require('./helpers');

test.afterEach(restore);

test('methods return a Promise of the body when no callback is given', async () => {
	const { api, sent } = makeClient({ users: [1] });

	const promise = api.users.getUsers({ search: 'Ann' });
	assert.ok(promise instanceof Promise);
	assert.deepStrictEqual(await promise, { users: [1] });
	check(sent[0], 'get', 'users', { role: 'employee', search: 'Ann' });
});

test('methods return nothing when a callback is given', async () => {
	const { api } = makeClient();
	let result;
	const { body } = await call((cb) => {
		result = api.units.listUnits({}, cb);
	});
	assert.strictEqual(result, undefined);
	assert.deepStrictEqual(body, { ok: true });
});

test('every method returns a Promise without a callback', async () => {
	const { api, sent } = makeClient();
	let count = 0;

	for (const moduleName of Object.keys(api)) {
		const module = api[moduleName];
		if (!module || typeof module !== 'object') continue;

		for (const name of Object.keys(module)) {
			const type = moduleName === 'events' ? 'ilt' : 1;
			const promise = module[name](type, 2, {}, {});
			assert.ok(promise instanceof Promise, `${moduleName}.${name}`);
			await promise;
			count++;
		}
	}

	assert.strictEqual(count, 149);
	assert.strictEqual(sent.length, 149);
});

test('the callback can come right after the last argument used', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.users.getUsers(cb));
	await call((cb) => api.users.getUserDetails(5, cb));
	check(sent[0], 'get', 'users', { role: 'employee' });
	check(sent[1], 'get', 'users/5', { external_id: 'false' });
});

test('errors reject the Promise with status, method, url and data', async () => {
	const { api } = makeClient(() =>
		Promise.reject({
			response: { status: 404, data: { message: 'User not found' } },
		}),
	);

	await assert.rejects(api.users.getUserDetails(9), (error) => {
		assert.strictEqual(error.message, 'User not found');
		assert.strictEqual(error.status, 404);
		assert.strictEqual(error.method, 'GET');
		assert.strictEqual(error.url, 'users/9');
		assert.deepStrictEqual(error.data, { message: 'User not found' });
		return true;
	});
});

test('a 429 has the plain-text message from the API', async () => {
	const { api } = makeClient(() =>
		Promise.reject({
			response: { status: 429, data: 'Too many requests. Limit 2000.' },
		}),
	);
	await assert.rejects(api.usage.getUsage(), {
		status: 429,
		message: 'Too many requests. Limit 2000.',
	});
});

test('an error status with an empty body uses a generic message', async () => {
	const { api } = makeClient(() =>
		Promise.reject({ response: { status: 500, data: '' } }),
	);
	await assert.rejects(api.usage.getUsage(), {
		status: 500,
		message: 'Request failed with status code 500',
	});
});

test('network errors keep the underlying cause', async () => {
	const cause = new Error('getaddrinfo ENOTFOUND api.schoox.com');
	const { api } = makeClient(() =>
		Promise.reject(new TypeError('fetch failed', { cause })),
	);

	await assert.rejects(api.usage.getUsage(), (error) => {
		assert.strictEqual(error.message, 'getaddrinfo ENOTFOUND api.schoox.com');
		assert.strictEqual(error.status, undefined);
		assert.strictEqual(error.cause.cause, cause);
		return true;
	});
});

test('response bodies: JSON is parsed, text is kept, empty is an empty string', async () => {
	assert.deepStrictEqual(await makeClient({ a: 1 }).api._get('x', {}), {
		a: 1,
	});
	assert.strictEqual(
		await makeClient('plain text').api._get('x', {}),
		'plain text',
	);
	assert.strictEqual(
		await makeClient(() => Promise.resolve({ status: 204 })).api._get('x', {}),
		'',
	);
});

test('groups, badges and content turn an empty body into {}', async () => {
	const { api } = makeClient(() => Promise.resolve({ status: 204 }));
	assert.deepStrictEqual(await api.groups.listGroups({}), {});
	assert.deepStrictEqual(await api.badges.awardBadge(1, [2]), {});
});

test('path values are encoded so a title with # or / stays in one segment', async () => {
	const { api, sent } = makeClient();
	await api.units.deleteUnit('Store #12/A', { title: true });
	const url = new URL(sent[0].fullUrl);
	assert.strictEqual(url.pathname, '/v1/units/Store%20%2312%2FA');
	assert.strictEqual(url.search, '?title=true&acadId=123');
});

test('a bad event type rejects without sending a request', async () => {
	const { api, sent } = makeClient();
	await assert.rejects(api.events.listEvents('webinar'), {
		message: 'Event type must be "ilt" or "vc", got "webinar".',
	});
	assert.strictEqual(sent.length, 0);
});

test('legacy argument forms also work with Promises', async () => {
	const { api, sent } = makeClient();

	await api.curriculums.getUserCurriculums({ userId: 5 });
	await api.courses.issueCustomCertificate(3, { users: [1] });
	await api.dashboard.getUsers({ role: 'customer' });

	check(sent[0], 'get', 'curriculums', { userId: 5 });
	check(sent[1], 'put', 'courses/3/issueCustomCertificate', {}, { users: [1] });
	check(sent[2], 'get', 'dashboard/users', { role: 'customer' });
});

test('options.fetch replaces the built-in fetch', async () => {
	const seen = [];
	const api = new Schoox('123', 'secret-key', undefined, {
		fetch: async (url, init) => {
			seen.push([init.method, url, init.headers['X-API-KEY']]);
			return new Response('{"custom":true}', { status: 200 });
		},
	});

	assert.deepStrictEqual(await api.jobs.listJobs({ search: 'Cook' }), {
		custom: true,
	});
	assert.deepStrictEqual(seen, [
		[
			'GET',
			'https://api.schoox.com/v1/jobs?search=Cook&acadId=123',
			'secret-key',
		],
	]);
});

test('request bodies are sent as JSON', async () => {
	const seen = [];
	const api = new Schoox('123', 'k', undefined, {
		fetch: async (url, init) => {
			seen.push(init);
			return new Response('', { status: 200 });
		},
	});

	await api.types.createType({ name: 'Region' });
	await api.types.listTypes();

	assert.strictEqual(seen[0].headers['Content-Type'], 'application/json');
	assert.strictEqual(seen[0].body, '{"name":"Region"}');
	assert.strictEqual(seen[1].body, undefined);
	assert.strictEqual(seen[1].headers['Content-Type'], undefined);
});

test('query strings are written the way axios wrote them', () => {
	assert.strictEqual(
		Schoox._buildUrl('https://api.schoox.com/v1', 'units', {
			a: [1, 2],
			b: 'x y',
			c: 'a@b.com:1,2',
			d: undefined,
			e: null,
			f: true,
			g: new Date(0),
			h: { i: 1 },
		}),
		'https://api.schoox.com/v1/units?a[]=1&a[]=2&b=x+y&c=a%40b.com:1,2&f=true&g=1970-01-01T00:00:00.000Z&h[i]=1',
	);
});

test('a table row without a verb is rejected when the client is built', () => {
	const { build } = require('../api/endpoint');
	assert.throws(
		() => build({}, { broken: { args: [] } }),
		/broken needs one of/,
	);
});
