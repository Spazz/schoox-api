const { build, finish } = require('./endpoint');

const MODULES = [
	'usage',
	'users',
	'groups',
	'exams',
	'events',
	'dashboard',
	'curriculums',
	'courses',
	'content',
	'badges',
	'units',
	'aboves',
	'jobs',
	'types',
	'skills',
];

class Schoox {
	#apiKey;
	#acadId;
	#fetch;

	/**
	 * Creates a new Schoox API client.
	 *
	 * @param {string}      acad_id             Your academy ID.
	 * @param {string}      api_key             Your academy API key.
	 * @param {string}      [env]               "prod" (default), "stage", or a full base URL such as "https://api.schoox.com/v1".
	 * @param {Object}      [options]           Optional settings.
	 * @param {boolean}     [options.debug]     When true, logs the method and path of every request.
	 * @param {Function}    [options.fetch]     A fetch function to use instead of the built-in one, for example to add a proxy or timeout.
	 */
	constructor(acad_id, api_key, env, options) {
		options = options || {};

		if (typeof env === 'string' && /^https?:\/\//.test(env)) {
			this.baseURL = env;
		} else if (env === 'stage') {
			this.baseURL = 'https://staging.schoox.com/api/v1';
		} else {
			this.baseURL = 'https://api.schoox.com/v1';
		}

		this.debug = options.debug === true;

		this.#acadId = acad_id;
		this.#apiKey = api_key;
		this.#fetch = options.fetch;

		for (const name of MODULES) {
			this[name] = build(this, require('./calls/' + name));
		}
	}

	/**
	 * Sends a request to the Schoox API and returns a Promise of the response body.
	 * The API key is sent in the X-API-KEY header so it stays out of URLs and logs.
	 *
	 * The Promise rejects with an Error that has these extra fields:
	 *   status  HTTP status code (undefined for network errors). 429 means the per-minute call limit was reached.
	 *   method  HTTP method.
	 *   url     Path that was called.
	 *   data    Response body, if any.
	 *   cause   The original error, for network errors.
	 */
	async _send(method, url, parameters, requestObject) {
		const fullUrl = Schoox._buildUrl(this.baseURL, url, {
			...parameters,
			acadId: this.#acadId,
		});

		const init = {
			method: method.toUpperCase(),
			headers: {
				Accept: 'application/json, text/plain, */*',
				'X-API-KEY': this.#apiKey,
			},
		};

		if (requestObject !== undefined && requestObject !== null) {
			init.headers['Content-Type'] = 'application/json';
			init.body =
				typeof requestObject === 'string'
					? requestObject
					: JSON.stringify(requestObject);
		}

		if (this.debug) {
			console.log(`${method.toUpperCase()}:`, url);
		}

		const fetchFn = this.#fetch || globalThis.fetch;
		let response;
		let data;

		try {
			response = await fetchFn(fullUrl, init);
			data = Schoox._parse(await response.text());
		} catch (error) {
			const cause = error && error.cause;
			throw Schoox._toError(
				{ message: (cause && cause.message) || error.message, cause: error },
				method,
				url,
			);
		}

		if (!response.ok) {
			throw Schoox._toError(
				{
					message: `Request failed with status code ${response.status}`,
					response: { status: response.status, data: data },
				},
				method,
				url,
			);
		}

		return data;
	}

	/**
	 * Same as _send, but calls back with (error, body) when a callback is given.
	 */
	_request(method, url, parameters, requestObject, callback) {
		return finish(this._send(method, url, parameters, requestObject), callback);
	}

	_get(url, parameters, callback) {
		return this._request('get', url, parameters, undefined, callback);
	}

	_put(url, parameters, requestObject, callback) {
		return this._request('put', url, parameters, requestObject, callback);
	}

	_post(url, parameters, requestObject, callback) {
		return this._request('post', url, parameters, requestObject, callback);
	}

	_delete(url, parameters, callback) {
		return this._request('delete', url, parameters, undefined, callback);
	}

	/** Parses a JSON response. Plain text, such as a 429 message, is returned as a string. */
	static _parse(text) {
		if (!text) {
			return '';
		}

		try {
			return JSON.parse(text);
		} catch (e) {
			return text;
		}
	}

	static _toError(error, method, url) {
		const response = error.response;
		let message = error.message;

		if (response && response.data) {
			message =
				typeof response.data === 'string'
					? response.data
					: response.data.message || JSON.stringify(response.data);
		}

		const err = new Error(message);
		err.status = response ? response.status : undefined;
		err.method = method.toUpperCase();
		err.url = url;
		err.data = response ? response.data : undefined;
		if (error.cause) {
			err.cause = error.cause;
		}
		return err;
	}

	/**
	 * Joins the base URL, path and query string.
	 * The query string is written the same way axios (used before 3.1) wrote it:
	 * arrays as key[]=a&key[]=b, nested objects as key[sub]=value, dates as ISO strings,
	 * undefined and null left out.
	 */
	static _buildUrl(baseURL, url, parameters) {
		let full = baseURL.replace(/\/?\/$/, '') + '/' + url.replace(/^\/+/, '');
		const query = Schoox._serialize(parameters);

		if (query) {
			const hash = full.indexOf('#');
			if (hash !== -1) {
				full = full.slice(0, hash);
			}
			full += (full.indexOf('?') === -1 ? '?' : '&') + query;
		}

		return full;
	}

	static _serialize(parameters) {
		const pairs = [];

		const encode = (value) =>
			encodeURIComponent(value)
				.replace(/%3A/gi, ':')
				.replace(/%24/g, '$')
				.replace(/%2C/gi, ',')
				.replace(/%20/g, '+')
				.replace(/%5B/gi, '[')
				.replace(/%5D/gi, ']');

		const isPlain = (value) =>
			value !== null &&
			typeof value === 'object' &&
			(Object.getPrototypeOf(value) === Object.prototype ||
				Object.getPrototypeOf(value) === null);
		const isVisitable = (value) => Array.isArray(value) || isPlain(value);
		const isEmpty = (value) => value === undefined || value === null;
		const convert = (value) =>
			value instanceof Date ? value.toISOString() : value;
		const add = (key, value) =>
			pairs.push(encode(key) + '=' + encode(convert(value)));
		const keyFor = (path, key) =>
			path
				.concat(key)
				.map((token, i) => {
					token = String(token).replace(/\[\]$/, '');
					return i ? '[' + token + ']' : token;
				})
				.join('');

		function visit(value, path) {
			for (const rawKey of Object.keys(value)) {
				const item = value[rawKey];
				const key = typeof rawKey === 'string' ? rawKey.trim() : rawKey;

				if (isEmpty(item)) continue;

				if (!path.length && typeof item === 'object') {
					if (key.endsWith('{}')) {
						add(key, JSON.stringify(item));
						continue;
					}
					if (Array.isArray(item) && !item.some(isVisitable)) {
						for (const el of item) {
							if (!isEmpty(el)) add(key.replace(/\[\]$/, '') + '[]', el);
						}
						continue;
					}
				}

				if (isVisitable(item)) {
					visit(item, path.concat(key));
				} else {
					add(keyFor(path, key), item);
				}
			}
		}

		visit(parameters || {}, []);
		return pairs.join('&');
	}
}

module.exports = Schoox;
