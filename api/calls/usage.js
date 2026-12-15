// Endpoint table for the usage module. See api/endpoint.js for the row format.

module.exports = {
	//#region GET /usage
	/** Returns the calls remaining in the current one-minute window for your API key. This call also counts against the window it reports. */
	getUsage: {
		get: 'usage',
		args: [],
	},
	//#endregion
};
