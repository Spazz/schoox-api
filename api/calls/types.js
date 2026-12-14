module.exports = function (schoox) {
	return {
		//#region POST /types
		/**
		 * Creates a new Type.
		 *
		 * @param {Object}      requestObject           Request object schema.
		 * @param {string}      requestObject.name      Required, name of the type.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the created type.
		 */
		createType: function (requestObject, callback) {
			schoox._post('types', {}, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /types/bulk
		/**
		 * Creates multiple Types via a single request.
		 *
		 * @param {Array}       types                   Array of types, e.g. [{ name: "Region" }, { name: "Contract" }]
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the created types.
		 */
		createBulkTypes: function (types, callback) {
			schoox._post('types/bulk', {}, types, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /types/:typeid
		/**
		 * Changes the name of a Type.
		 *
		 * @param {number}      typeId                  The ID of the type.
		 * @param {Object}      requestObject           Request object schema.
		 * @param {string}      requestObject.name      Required, new name of the type.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		editType: function (typeId, requestObject, callback) {
			schoox._put(
				`types/${typeId}`,
				{},
				requestObject,
				function (error, body) {
					callback(error, body);
				}
			);
		},
		//#endregion

		//#region DELETE /types/:typeid
		/**
		 * Deletes a specified type.
		 *
		 * @param {number}      typeId                  The ID of the type.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		deleteType: function (typeId, callback) {
			schoox._delete(`types/${typeId}`, {}, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /types
		/**
		 * Returns a list of all Types of your Academy.
		 *
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Array}       callback.body           Response body containing the list of types.
		 */
		listTypes: function (callback) {
			schoox._get('types', {}, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion
	};
};
