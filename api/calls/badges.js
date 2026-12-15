// Endpoint table for the badges module. See api/endpoint.js for the row format.
const { orEmpty } = require('../endpoint');

module.exports = {
	//#region GET /badges
	/** Returns a list of all badges according to their type */
	listBadges: {
		get: 'badges',
		args: ['options'],
		query: '*',
		response: orEmpty,
	},
	//#endregion

	//#region PUT /badges/:badgeid/award
	/** Awards a badge to a list of users. Maximum 10 users per request. */
	awardBadge: {
		put: 'badges/:badgeid/award',
		args: ['badgeid', 'users'],
		body: (a) => ({ user_ids: a.users }),
		response: orEmpty,
	},
	//#endregion
};
