const axios = require('axios');

class Schoox {
	#apiKey;
	#acadId;

	/**
	 * Creates a new Schoox API client.
	 *
	 * @param {string}      acad_id             Your academy ID.
	 * @param {string}      api_key             Your academy API key.
	 * @param {string}      [env]               "prod" (default), "stage", or a full base URL such as "https://api.schoox.com/v1".
	 * @param {Object}      [options]           Optional settings.
	 * @param {boolean}     [options.debug]     When true, logs the method and path of every request.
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

		this.usage = require('./calls/usage')(this);
		this.users = require('./calls/users')(this);
		this.groups = require('./calls/groups')(this);
		this.exams = require('./calls/exams')(this);
		this.events = require('./calls/events')(this);
		this.dashboard = require('./calls/dashboard')(this);
		this.curriculums = require('./calls/curriculums')(this);
		this.courses = require('./calls/courses')(this);
		this.content = require('./calls/content')(this);
		this.badges = require('./calls/badges')(this);
		this.units = require('./calls/units')(this);
		this.aboves = require('./calls/aboves')(this);
		this.jobs = require('./calls/jobs')(this);
		this.types = require('./calls/types')(this);
		this.skills = require('./calls/skills')(this);
	}

	/**
	 * Sends a request to the Schoox API and calls back with (error, body).
	 * The API key is sent in the X-API-KEY header so it stays out of URLs and logs.
	 *
	 * On failure, error is an Error with these extra fields:
	 *   status  HTTP status code (undefined for network errors). 429 means the per-minute call limit was reached.
	 *   method  HTTP method.
	 *   url     Path that was called.
	 *   data    Response body, if any.
	 */
	_request(method, url, parameters, requestObject, callback) {
		const config = {
			method: method,
			url: url,
			baseURL: this.baseURL,
			params: { ...parameters, acadId: this.#acadId },
			headers: { 'X-API-KEY': this.#apiKey },
		};

		if (requestObject !== undefined) {
			config.data = requestObject;
		}

		if (this.debug) {
			console.log(`${method.toUpperCase()}:`, url);
		}

		// Two-argument then, so an error thrown inside the caller's callback
		// is not caught here and the callback is never called twice.
		axios.request(config).then(
			function (response) {
				callback(null, response.data === undefined ? {} : response.data);
			},
			function (error) {
				callback(Schoox._toError(error, method, url), {});
			},
		);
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
		return err;
	}

	_get(url, parameters, callback) {
		this._request('get', url, parameters, undefined, callback);
	}

	_put(url, parameters, requestObject, callback) {
		this._request('put', url, parameters, requestObject, callback);
	}

	_post(url, parameters, requestObject, callback) {
		this._request('post', url, parameters, requestObject, callback);
	}

	_delete(url, parameters, callback) {
		this._request('delete', url, parameters, undefined, callback);
	}
}

module.exports = Schoox;
