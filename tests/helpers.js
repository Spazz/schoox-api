const assert = require('node:assert');
const Schoox = require('../api/schoox');

const realFetch = globalThis.fetch;

/**
 * Turns a captured fetch call into { method, url, params, data, headers }.
 * url is the path after the base URL. params holds the query string values as strings,
 * with key[]=a&key[]=b read back as an array.
 */
function describe(api, url, init) {
	const parsed = new URL(url);
	const base = api.baseURL.replace(/\/?\/$/, '') + '/';
	const params = {};

	for (const [key, value] of parsed.searchParams) {
		if (key.endsWith('[]')) {
			const name = key.slice(0, -2);
			(params[name] = params[name] || []).push(value);
		} else {
			params[key] = value;
		}
	}

	const config = {
		method: init.method.toLowerCase(),
		url: (parsed.origin + parsed.pathname).slice(base.length),
		params: params,
		headers: init.headers,
		fullUrl: url,
	};

	if (init.body !== undefined) {
		config.data = JSON.parse(init.body);
	}

	return config;
}

/**
 * Creates a client whose HTTP requests are captured instead of sent.
 * reply can be a value to answer with as the response body, or a function
 * that receives the captured request and returns a Promise of { status, data }.
 * A rejection with error.response = { status, data } answers with that status;
 * any other rejection acts as a network error.
 */
function makeClient(reply, env, options) {
	const sent = [];
	let api;

	globalThis.fetch = async function (url, init) {
		const config = describe(api, url, init);
		sent.push(config);

		let result;
		if (typeof reply === 'function') {
			try {
				result = await reply(config);
			} catch (error) {
				if (!error || !error.response) throw error;
				result = error.response;
			}
		} else {
			result = {
				status: 200,
				data: reply === undefined ? { ok: true } : reply,
			};
		}

		const status = result.status || 200;
		const data = result.data;
		const text =
			data === undefined || data === ''
				? ''
				: typeof data === 'string'
					? data
					: JSON.stringify(data);
		return new Response([204, 205, 304].includes(status) ? null : text, {
			status,
		});
	};

	api = new Schoox('123', 'secret-key', env, options);
	return { api, sent };
}

/**
 * Calls fn with a node-style callback and resolves with { error, body }.
 */
function call(fn) {
	return new Promise(function (resolve) {
		fn(function (error, body) {
			resolve({ error, body });
		});
	});
}

/**
 * Removes undefined values so params can be compared with deepStrictEqual.
 */
function defined(obj) {
	const out = {};
	for (const key of Object.keys(obj || {})) {
		if (obj[key] !== undefined) out[key] = obj[key];
	}
	return out;
}

/** Writes a value the way it appears in a query string. */
function asQuery(value) {
	if (Array.isArray(value)) return value.map(String);
	return String(value);
}

/**
 * Checks the method, path, query parameters and body of a captured request.
 * acadId is always expected in the query string. Expected parameter values
 * are compared as the strings they become in the query string.
 */
function check(config, method, url, params, data) {
	assert.strictEqual(config.method, method);
	assert.strictEqual(config.url, url);

	const expected = {};
	for (const [key, value] of Object.entries(
		defined({ ...params, acadId: '123' }),
	)) {
		if (value !== null) expected[key] = asQuery(value);
	}
	assert.deepStrictEqual(config.params, expected);

	if (data === undefined) {
		assert.strictEqual(config.data, undefined);
	} else {
		// Compare the body as it goes over the wire (JSON drops undefined keys).
		assert.deepStrictEqual(config.data, JSON.parse(JSON.stringify(data)));
	}
}

function restore() {
	globalThis.fetch = realFetch;
}

module.exports = { makeClient, call, check, defined, restore };
