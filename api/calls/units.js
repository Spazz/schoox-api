// Endpoint table for the units module. See api/endpoint.js for the row format.

module.exports = {
	//#region GET /units/:unitid
	/** Get the details of a unit like name, external id, above unit details. */
	getUnitDetails: {
		get: 'units/:unitId',
		args: ['unitId', 'options'],
		query: ['external_id'],
	},
	//#endregion

	//#region GET /units
	/** Returns a list of Units of your Academy. */
	listUnits: {
		get: 'units',
		args: ['options'],
		query: ['search', 'search_above', 'above_id', 'start', 'limit'],
	},
	//#endregion

	//#region POST /units
	/** Creates a new Unit and connects it to Above Units, via an array of Above Unit IDs (above_ids) or an array of Above Unit names (above_names). */
	createUnit: {
		post: 'units',
		args: ['requestObject'],
		body: 'requestObject',
	},
	//#endregion

	//#region POST /units/bulk
	/** Creates multiple Units (maximum of 100) via a single request. */
	createBulkUnits: {
		post: 'units/bulk',
		args: ['units'],
		body: 'units',
	},
	//#endregion

	//#region PUT /units/:unitid
	/** Changes the name, external ID, and/or the above units of a Unit. */
	editUnit: {
		put: 'units/:unitId',
		args: ['unitId', 'options', 'requestObject'],
		query: ['external_id', 'title'],
		body: 'requestObject',
	},
	//#endregion

	//#region DELETE /units/:unitid
	/** Deletes a specific Unit. */
	deleteUnit: {
		delete: 'units/:unitId',
		args: ['unitId', 'options'],
		query: ['title', 'external_id'],
	},
	//#endregion

	//#region PUT /units/:unitid/archive
	/** Archives a Unit. */
	archiveUnit: {
		put: 'units/:unitId/archive',
		args: ['unitId', 'options'],
		query: ['external_id', 'title'],
	},
	//#endregion

	//#region PUT /units/:unitid/unArchive
	/** Unarchives a Unit. */
	unarchiveUnit: {
		put: 'units/:unitId/unArchive',
		args: ['unitId', 'options'],
		query: ['title'],
	},
	//#endregion

	//#region DELETE /units/archived/:unitid
	/** Deletes a specific Archived Unit. */
	deleteArchivedUnit: {
		delete: 'units/archived/:unitId',
		args: ['unitId', 'options'],
		query: ['title'],
	},
	//#endregion

	//#region GET /units/archived
	/** Returns a list of Archived Units of your Academy. */
	listArchivedUnits: {
		get: 'units/archived',
		args: ['options'],
		query: ['search', 'search_above', 'above_id', 'start', 'limit'],
	},
	//#endregion
};
