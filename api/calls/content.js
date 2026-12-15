// Endpoint table for the content module. See api/endpoint.js for the row format.
const { orEmpty } = require('../endpoint');

module.exports = {
	//#region GET /content
	/** Returns Details about the Academy content. */
	listContent: {
		get: 'content',
		args: ['options'],
		query: '*',
		response: orEmpty,
	},
	//#endregion

	//#region GET /content/categories
	/** Returns Academy Content categories. */
	listCategories: {
		get: 'content/categories',
		args: ['options'],
		query: '*',
		response: orEmpty,
	},
	//#endregion

	//#region GET /content/venues
	/** Returns a list of Venues. */
	listVenues: {
		get: 'content/venues',
		args: ['options'],
		query: '*',
		response: orEmpty,
	},
	//#endregion

	//#region GET /content/timezones
	/** Returns a list of available Timezones. */
	listTimezones: {
		get: 'content/timezones',
		args: [],
		query: '*',
		response: orEmpty,
	},
	//#endregion
};
