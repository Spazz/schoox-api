module.exports = function (schoox) {
	return {
		//#region GET /units/:unitid
		/**
		 * Get the details of a unit like name, external id, above unit details.
		 *
		 * @param {string}      unitId                  The ID of the unit, or its external ID.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.external_id]   Sets whether the ID given is the external ID of the Unit. By default, the value is "false".
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the details of the unit.
		 */
		getUnitDetails: function (unitId, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._get(`units/${unitId}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /units
		/**
		 * Returns a list of Units of your Academy.
		 *
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {string}      [options.search]            Search by Unit title. Comma separate for multiple search terms.
		 * @param {string}      [options.search_above]      Filter by Above Unit title.
		 * @param {number}      [options.above_id]          Filter Units by an Above Unit ID.
		 * @param {number}      [options.start]             List's starting position.
		 * @param {number}      [options.limit]             Number of Units to return per request, up to a maximum of 100,000. Defaults to 100.
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Array}       callback.body               Response body containing the list of units.
		 */
		listUnits: function (options, callback) {
			options = options || {};

			const req = {
				search: options.search,
				search_above: options.search_above,
				above_id: options.above_id,
				start: options.start,
				limit: options.limit,
			};

			schoox._get('units', req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /units
		/**
		 * Creates a new Unit and connects it to Above Units, via an array of Above Unit IDs (above_ids) or an array of Above Unit names (above_names).
		 *
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {string}      requestObject.name              Required, name of the unit.
		 * @param {Array}       [requestObject.above_ids]       Above Unit IDs to connect the unit to.
		 * @param {Array}       [requestObject.above_names]     Above Unit names to connect the unit to, instead of above_ids.
		 * @param {string}      [requestObject.external_id]     External ID of the unit.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body containing the created unit.
		 */
		createUnit: function (requestObject, callback) {
			schoox._post('units', {}, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /units/bulk
		/**
		 * Creates multiple Units (maximum of 100) via a single request.
		 *
		 * @param {Array}       units                   Array of units, e.g. [{ name: "Austin", above_ids: [109], external_id: "AUSTIN.TX" }, ...]
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the created units.
		 */
		createBulkUnits: function (units, callback) {
			schoox._post('units/bulk', {}, units, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /units/:unitid
		/**
		 * Changes the name, external ID, and/or the above units of a Unit.
		 *
		 * @param {string}      unitId                          The ID of the unit, its external ID, or its title.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.external_id]           Sets whether the unitId given is the external ID of the Unit.
		 * @param {boolean}     [options.title]                 Sets whether the unitId given is the current title of the Unit.
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {string}      requestObject.name              Name of the unit.
		 * @param {Array}       requestObject.above_ids         Above Unit IDs.
		 * @param {string}      [requestObject.newExternalId]   The new external ID value.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body. Empty on success (204).
		 */
		editUnit: function (unitId, options, requestObject, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
				title: options.title,
			};

			schoox._put(
				`units/${unitId}`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				}
			);
		},
		//#endregion

		//#region DELETE /units/:unitid
		/**
		 * Deletes a specific Unit.
		 *
		 * @param {string}      unitId                  The ID of the unit, its external ID, or its title.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.title]         Sets whether the unitId given is the current title of the Unit.
		 * @param {boolean}     [options.external_id]   Sets whether the unitId given is the external ID of the Unit.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		deleteUnit: function (unitId, options, callback) {
			options = options || {};

			const req = {
				title: options.title,
				external_id: options.external_id,
			};

			schoox._delete(`units/${unitId}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /units/:unitid/archive
		/**
		 * Archives a Unit.
		 *
		 * @param {string}      unitId                  The ID of the unit, its external ID, or its title.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.external_id]   Sets whether the unitId given is the external ID of the Unit.
		 * @param {boolean}     [options.title]         Sets whether the unitId given is the current title of the Unit.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		archiveUnit: function (unitId, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
				title: options.title,
			};

			schoox._put(
				`units/${unitId}/archive`,
				req,
				undefined,
				function (error, body) {
					callback(error, body);
				}
			);
		},
		//#endregion

		//#region PUT /units/:unitid/unArchive
		/**
		 * Unarchives a Unit.
		 *
		 * @param {string}      unitId                  The ID of the unit, or its title.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.title]         Sets whether the unitId given is the current title of the Unit.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		unarchiveUnit: function (unitId, options, callback) {
			options = options || {};

			const req = {
				title: options.title,
			};

			schoox._put(
				`units/${unitId}/unArchive`,
				req,
				undefined,
				function (error, body) {
					callback(error, body);
				}
			);
		},
		//#endregion

		//#region DELETE /units/archived/:unitid
		/**
		 * Deletes a specific Archived Unit.
		 *
		 * @param {string}      unitId                  The ID of the archived unit, or its title.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.title]         Sets whether the unitId given is the current title of the Unit.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		deleteArchivedUnit: function (unitId, options, callback) {
			options = options || {};

			const req = {
				title: options.title,
			};

			schoox._delete(
				`units/archived/${unitId}`,
				req,
				function (error, body) {
					callback(error, body);
				}
			);
		},
		//#endregion

		//#region GET /units/archived
		/**
		 * Returns a list of Archived Units of your Academy.
		 *
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {string}      [options.search]            Search by Unit title.
		 * @param {string}      [options.search_above]      Filter by Above Unit title.
		 * @param {number}      [options.above_id]          Filter Units by an Above Unit ID.
		 * @param {number}      [options.start]             List's starting position.
		 * @param {number}      [options.limit]             Number of Units to return per page, up to a maximum of 10,000. Defaults to 100.
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Array}       callback.body               Response body containing the list of archived units.
		 */
		listArchivedUnits: function (options, callback) {
			options = options || {};

			const req = {
				search: options.search,
				search_above: options.search_above,
				above_id: options.above_id,
				start: options.start,
				limit: options.limit,
			};

			schoox._get('units/archived', req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion
	};
};
