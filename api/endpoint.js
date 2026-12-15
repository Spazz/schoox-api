/**
 * Builds API methods from endpoint tables.
 *
 * Each file in api/calls exports a table. Each row describes one method:
 *
 *   get | post | put | delete   Path, with :name placeholders filled from args. Exactly one is required.
 *   args       Names of the method's positional arguments, not counting the callback.
 *              Or a function that takes the arguments and returns them as a { name: value } object.
 *   query      Keys to copy from the options argument into the query string,
 *              '*' to send every key of options, or a function of the named arguments.
 *   defaults   Values to use when an option is missing or falsy, e.g. { role: 'employee' }.
 *   format     Functions that convert an option before it is sent, e.g. { ids: list }.
 *   body       Name of the argument to send as the JSON body, or a function of the named arguments.
 *   response   Function that converts the response body before it is returned.
 *   validate   Function of the named arguments that returns an error message to stop the request.
 *   redirect   Function of the arguments that returns the name of another method in the same table to call instead.
 *
 * The options argument defaults to {}. A trailing function argument is the callback.
 * Without a callback, a method returns a Promise.
 */

const VERBS = ['get', 'post', 'put', 'delete'];

/** Sends an array as a comma-separated list. */
function list(value) {
	return Array.isArray(value) ? value.join(',') : value;
}

/** Sends an array as a JSON string. */
function json(value) {
	return Array.isArray(value) ? JSON.stringify(value) : value;
}

/** Sends true, or leaves the parameter out (the API treats any value as true). */
function onlyTrue(value) {
	return value ? true : undefined;
}

/** Turns an empty response body into {}. */
function orEmpty(body) {
	return body || {};
}

/**
 * Calls back with (error, body) when a callback is given, otherwise returns the Promise.
 * The two-argument then makes sure an error thrown inside the callback does not call it a second time.
 */
function finish(promise, callback) {
	if (typeof callback !== 'function') {
		return promise;
	}

	promise.then(
		function (body) {
			callback(null, body);
		},
		function (error) {
			callback(error, {});
		},
	);
}

/** Encodes the characters that would change the meaning of a path segment. */
function pathValue(value) {
	return String(value).replace(/[%/?#]/g, encodeURIComponent);
}

function namedArgs(spec, input) {
	let args;

	if (typeof spec.args === 'function') {
		args = spec.args(...input);
	} else {
		args = {};
		(spec.args || []).forEach(function (name, i) {
			args[name] = input[i];
		});
	}

	args.options = args.options || {};
	return args;
}

function buildQuery(spec, args) {
	if (spec.query === '*') {
		return { ...args.options };
	}

	if (typeof spec.query === 'function') {
		return spec.query(args);
	}

	const query = {};
	const defaults = spec.defaults || {};
	const format = spec.format || {};

	for (const key of spec.query || []) {
		let value = args.options[key];

		if (key in defaults) {
			value = value || defaults[key];
		}
		if (format[key]) {
			value = format[key](value);
		}

		query[key] = value;
	}

	return query;
}

function send(schoox, spec, input) {
	const verb = VERBS.find((v) => spec[v] !== undefined);
	const args = namedArgs(spec, input);

	const problem = spec.validate && spec.validate(args);
	if (problem) {
		return Promise.reject(new Error(problem));
	}

	const path = spec[verb].replace(/:([A-Za-z_]+)/g, function (match, name) {
		return pathValue(args[name]);
	});

	let body;
	if (typeof spec.body === 'function') {
		body = spec.body(args);
	} else if (spec.body) {
		body = args[spec.body];
	}

	const request = schoox._send(verb, path, buildQuery(spec, args), body);
	return spec.response ? request.then(spec.response) : request;
}

/**
 * Turns an endpoint table into an object of methods bound to a Schoox client.
 */
function build(schoox, table) {
	const methods = {};

	for (const name of Object.keys(table)) {
		const spec = table[name];

		if (!VERBS.some((v) => spec[v] !== undefined)) {
			throw new Error(`Endpoint ${name} needs one of: ${VERBS.join(', ')}.`);
		}

		methods[name] = function (...input) {
			const callback =
				typeof input[input.length - 1] === 'function' ? input.pop() : undefined;

			const target = spec.redirect && spec.redirect(...input);
			if (target) {
				return callback
					? methods[target](...input, callback)
					: methods[target](...input);
			}

			return finish(send(schoox, spec, input), callback);
		};
	}

	return methods;
}

module.exports = { build, finish, list, json, onlyTrue, orEmpty };
