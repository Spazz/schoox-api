module.exports = function (schoox) {
	return {
		//#region GET /aboves/:aboveid
		/**
		 * Get the details of an above unit like name, external id, type and parent information.
		 *
		 * @param {string}      aboveId                 The ID of the above unit, or its external ID.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.external_id]   Sets whether the ID given is the external ID of the Above Unit. By default, the value is "false".
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the details of the above unit.
		 */
		getAboveUnitDetails: function (aboveId, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._get(`aboves/${aboveId}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /aboves
		/**
		 * Returns a list of Above Units (max. 100/request) of your Academy.
		 *
		 * @param {Object}      [options]               Optional parameters.
		 * @param {number}      [options.type_id]       Filter Above Units by Type ID.
		 * @param {string}      [options.search]        Search by Above Unit title.
		 * @param {number}      [options.start]         Starting position.
		 * @param {number}      [options.limit]         Number of Above Units to return per request. Defaults to 100.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Array}       callback.body           Response body containing the list of above units.
		 */
		listAboveUnits: function (options, callback) {
			options = options || {};

			const req = {
				type_id: options.type_id,
				search: options.search,
				start: options.start,
				limit: options.limit,
			};

			schoox._get('aboves', req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /aboves
		/**
		 * Creates a new Above Unit and connects it to a Type. You can connect the above unit to a parent above unit by adding a parent_id value.
		 *
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {string}      requestObject.name              Required, name of the above unit.
		 * @param {number}      requestObject.type_id           Required, Type ID.
		 * @param {string}      [requestObject.external_id]     External ID of the above unit.
		 * @param {number}      [requestObject.parent_id]       ID of the parent above unit.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body containing the created above unit.
		 */
		createAboveUnit: function (requestObject, callback) {
			schoox._post('aboves', {}, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /aboves/bulk
		/**
		 * Creates multiple Above Units (maximum of 100) via a single request.
		 *
		 * @param {Array}       aboveUnits              Array of above units, e.g. [{ name: "Greece", type_id: 6, external_id: "GR", parent_id: 4 }, ...]
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the created above units.
		 */
		createBulkAboveUnits: function (aboveUnits, callback) {
			schoox._post('aboves/bulk', {}, aboveUnits, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /aboves/:aboveid
		/**
		 * Changes the name, external ID, and/or the type of an Above Unit. You can connect or change the above unit's parent by adding a parent_id value.
		 *
		 * @param {string}      aboveId                         The ID of the above unit, its external ID, or its title.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.title]                 Sets whether the aboveId given is the current title of the Above Unit.
		 * @param {boolean}     [options.external_id]           Sets whether the aboveId given is the external ID of the Above Unit.
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {string}      requestObject.name              Name of the above unit.
		 * @param {number}      requestObject.type_id           Type ID.
		 * @param {string}      [requestObject.newExternalId]   The new external ID value.
		 * @param {number}      [requestObject.parent_id]       ID of the parent above unit.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body containing the result of the operation.
		 */
		editAboveUnit: function (aboveId, options, requestObject, callback) {
			options = options || {};

			const req = {
				title: options.title,
				external_id: options.external_id,
			};

			schoox._put(
				`aboves/${aboveId}`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region DELETE /aboves/:aboveid
		/**
		 * Deletes a specific Above Unit.
		 *
		 * @param {string}      aboveId                 The ID of the above unit, its external ID, or its title.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.title]         Sets whether the aboveId given is the current title of the Above Unit.
		 * @param {boolean}     [options.external_id]   Sets whether the aboveId given is the external ID of the Above Unit.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		deleteAboveUnit: function (aboveId, options, callback) {
			options = options || {};

			const req = {
				title: options.title,
				external_id: options.external_id,
			};

			schoox._delete(`aboves/${aboveId}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion
	};
};
