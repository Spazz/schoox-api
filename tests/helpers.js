const assert = require('node:assert');
const axios = require('axios');
const Schoox = require('../api/schoox');

const realRequest = axios.request;

/**
 * Creates a client whose HTTP requests are captured instead of sent.
 * reply can be a value to resolve with as the response body, or a function
 * that receives the request config and returns a Promise.
 */
function makeClient(reply, env, options) {
	const sent = [];

	axios.request = function (config) {
		sent.push(config);

		if (typeof reply === 'function') {
			return reply(config);
		}

		return Promise.resolve({
			status: 200,
			data: reply === undefined ? { ok: true } : reply,
		});
	};

	const api = new Schoox('123', 'secret-key', env, options);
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

/**
 * Checks the method, path, query parameters and body of a captured request.
 * acadId is always expected in the query string.
 */
function check(config, method, url, params, data) {
	assert.strictEqual(config.method, method);
	assert.strictEqual(config.url, url);
	assert.deepStrictEqual(defined(config.params), { ...params, acadId: '123' });
	if (data === undefined) {
		assert.strictEqual(config.data, undefined);
	} else {
		// Compare the body as it goes over the wire (JSON drops undefined keys).
		assert.deepStrictEqual(JSON.parse(JSON.stringify(config.data)), data);
	}
}

function restore() {
	axios.request = realRequest;
}

module.exports = { makeClient, call, check, defined, restore };
