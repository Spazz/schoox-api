// Endpoint table for the aboves module. See api/endpoint.js for the row format.

module.exports = {
	//#region GET /aboves/:aboveid
	/** Get the details of an above unit like name, external id, type and parent information. */
	getAboveUnitDetails: {
		get: 'aboves/:aboveId',
		args: ['aboveId', 'options'],
		query: ['external_id'],
	},
	//#endregion

	//#region GET /aboves
	/** Returns a list of Above Units (max. 100/request) of your Academy. */
	listAboveUnits: {
		get: 'aboves',
		args: ['options'],
		query: ['type_id', 'search', 'start', 'limit'],
	},
	//#endregion

	//#region POST /aboves
	/** Creates a new Above Unit and connects it to a Type. You can connect the above unit to a parent above unit by adding a parent_id value. */
	createAboveUnit: {
		post: 'aboves',
		args: ['requestObject'],
		body: 'requestObject',
	},
	//#endregion

	//#region POST /aboves/bulk
	/** Creates multiple Above Units (maximum of 100) via a single request. */
	createBulkAboveUnits: {
		post: 'aboves/bulk',
		args: ['aboveUnits'],
		body: 'aboveUnits',
	},
	//#endregion

	//#region PUT /aboves/:aboveid
	/** Changes the name, external ID, and/or the type of an Above Unit. You can connect or change the above unit's parent by adding a parent_id value. */
	editAboveUnit: {
		put: 'aboves/:aboveId',
		args: ['aboveId', 'options', 'requestObject'],
		query: ['title', 'external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region DELETE /aboves/:aboveid
	/** Deletes a specific Above Unit. */
	deleteAboveUnit: {
		delete: 'aboves/:aboveId',
		args: ['aboveId', 'options'],
		query: ['title', 'external_id'],
	},
	//#endregion
};
