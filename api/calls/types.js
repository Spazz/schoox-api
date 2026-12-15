// Endpoint table for the types module. See api/endpoint.js for the row format.

module.exports = {
	//#region POST /types
	/** Creates a new Type. */
	createType: {
		post: 'types',
		args: ['requestObject'],
		body: 'requestObject',
	},
	//#endregion

	//#region POST /types/bulk
	/** Creates multiple Types via a single request. */
	createBulkTypes: {
		post: 'types/bulk',
		args: ['types'],
		body: 'types',
	},
	//#endregion

	//#region PUT /types/:typeid
	/** Changes the name of a Type. */
	editType: {
		put: 'types/:typeId',
		args: ['typeId', 'requestObject'],
		body: 'requestObject',
	},
	//#endregion

	//#region DELETE /types/:typeid
	/** Deletes a specified type. */
	deleteType: {
		delete: 'types/:typeId',
		args: ['typeId'],
	},
	//#endregion

	//#region GET /types
	/** Returns a list of all Types of your Academy. */
	listTypes: {
		get: 'types',
		args: [],
	},
	//#endregion
};
