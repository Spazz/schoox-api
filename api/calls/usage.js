module.exports = function (schoox) {
	return {
		//#region GET /usage
		/**
		 * Returns the calls remaining in the current one-minute window for your API key.
		 * This call also counts against the window it reports.
		 *
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body, e.g. { availableCalls: 2000, until: "2000-01-01T01:01:01+00:00" }
		 */
		getUsage: function (callback) {
			schoox._get('usage', {}, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion
	};
};
