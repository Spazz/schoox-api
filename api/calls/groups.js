// Endpoint table for the groups module. See api/endpoint.js for the row format.
const { orEmpty } = require('../endpoint');

module.exports = {
	//#region GET /groups
	/** Returns a list of all academy groups. */
	listGroups: {
		get: 'groups',
		args: ['options'],
		query: '*',
		response: orEmpty,
	},
	//#endregion

	//#region PUT /groups/:groupid/associate
	/** Associates a list of users to a group. Maximum of 10 users per request. */
	addUserstoGroup: {
		put: 'groups/:groupid/associate',
		args: ['groupid', 'userIds'],
		body: (a) => ({ user_ids: a.userIds }),
		response: orEmpty,
	},
	//#endregion
};
