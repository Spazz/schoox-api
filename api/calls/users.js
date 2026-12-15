// Endpoint table for the users module. See api/endpoint.js for the row format.
const jobs = require('./jobs');
const units = require('./units');
const aboves = require('./aboves');

module.exports = {
	//#region GET /users
	/** Retrieves a list of academy users based on the specified role. */
	getUsers: {
		get: 'users',
		args: ['options'],
		query: [
			'role',
			'past',
			'search',
			'aboveId',
			'unitId',
			'jobId',
			'start',
			'limit',
		],
		defaults: { role: 'employee' },
	},
	//#endregion

	//#region GET /users/:userid
	/** Retrieves details of a specific user. */
	getUserDetails: {
		get: 'users/:userid',
		args: ['userid', 'options'],
		query: ['external_id', 'is_email'],
		defaults: { external_id: 'false' },
	},
	//#endregion

	//#region GET /users/:userid/badges
	/** Returns a list of user's academy badges. */
	getuserBadges: {
		get: 'users/:userid/badges',
		args: ['userid', 'options'],
		query: ['external_id'],
	},
	//#endregion

	//#region POST /users
	/** Creates and adds a user to the academy. Password is a mandatory field in order to create a user. If it is omitted, the user will be added through an academy invitation. Email, username or an external id are mandatory fields. Review the API documentation for more information regarding the details of this method. */
	createandAddUser: {
		post: 'users',
		args: ['userDetails'],
		body: 'userDetails',
	},
	//#endregion

	//#region PUT /users/:userid
	/** Edits the details of a specific user. */
	editUser: {
		put: 'users/:userid',
		args: ['userid', 'options', 'userData'],
		query: ['external_id'],
		body: 'userData',
	},
	//#endregion

	//#region DELETE /users/:userid
	/** Deletes a specific user. */
	removeUser: {
		delete: 'users/:userid',
		args: ['userid', 'options'],
		query: ['external_id'],
	},
	//#endregion

	//#region PUT /users/:userid/reactivate
	/** Reactivates a Past Employee as Employee. You can use the User Id or his/her external_id. */
	reactivateUser: {
		put: 'users/:userid/reactivate',
		args: ['userid', 'options'],
		query: ['external_id'],
	},
	//#endregion

	//#region PUT /users/:userid/roles
	/** Edit the roles of a given user. Available roles are: admin, training_manager, content_manager, professional_instructor, hourly_worker. */
	updateUsersRoles: {
		put: 'users/:userid/roles',
		args: ['userid', 'options'],
		query: ['external_id'],
		body: (a) => a.options.roles,
	},
	//#endregion

	//#region PUT /users/:userid/jobs
	/** Edit the jobs of a given user by an array of units/above units & their job Ids. User must be previously assigned to the specified units & above units. */
	updateUsersJobs: {
		put: 'users/:userid/jobs',
		args: ['userid', 'options'],
		query: ['external_id'],
		body: (a) => a.options.jobs,
	},
	//#endregion

	//#region PUT /users/:userid/units
	/** Adds Units to a given User by an array of Unit Ids. */
	addUnitsToUser: {
		put: 'users/:userId/units',
		args: ['userId', 'options'],
		query: ['external_id', 'title'],
		body: (a) => a.options.units,
	},
	//#endregion

	//#region PUT /users/:userid/aboves
	/** Adds Above Units to a given User by an array of Unit Ids. */
	addAboveUnitstoUser: {
		put: 'users/:userId/aboves',
		args: ['userId', 'aboveUnits', 'options'],
		query: ['external_id', 'title'],
		body: 'aboveUnits',
	},
	//#endregion

	//#region GET /users/:eventid/events
	/** Checks whether users (max. 10/request) are registered in a future Event. @deprecated This endpoint is no longer in the Schoox API documentation and may be removed. */
	getRegisteredUsersFutureEvents: {
		get: 'users/:eventid/events',
		args: ['eventid', 'userIDs'],
		query: (a) => ({ userIds: a.userIDs }),
	},
	//#endregion

	//#region POST /users/bulk
	/** Creates and adds multiple users (maximum of 10) to the academy via a single request. Each user takes the same fields as createandAddUser. If a password is left out, that user is added through an academy invitation. */
	createBulkUsers: {
		post: 'users/bulk',
		args: ['users'],
		body: 'users',
	},
	//#endregion

	//#region POST /users/invite
	/** Adds a user through an academy invitation. An email is mandatory. */
	inviteUser: {
		post: 'users/invite',
		args: ['userDetails'],
		body: 'userDetails',
	},
	//#endregion

	//#region POST /users/bulk/invite
	/** Adds multiple users through academy invitations via a single request. */
	inviteBulkUsers: {
		post: 'users/bulk/invite',
		args: ['users'],
		body: 'users',
	},
	//#endregion

	//#region DELETE /users/:userid/units/:unitid
	/** Removes a Unit from a given User. */
	removeUnitFromUser: {
		delete: 'users/:userId/units/:unitId',
		args: ['userId', 'unitId', 'options'],
		query: ['title', 'external_id'],
	},
	//#endregion

	//#region DELETE /users/:userid/aboves/:aboveid
	/** Removes an Above Unit from a given User. */
	removeAboveUnitFromUser: {
		delete: 'users/:userId/aboves/:aboveId',
		args: ['userId', 'aboveId', 'options'],
		query: ['title', 'external_id'],
	},
	//#endregion

	//#region PUT /users/:userid/courses
	/** Assigns one or more courses (max. 10/request) to a user. */
	assignCourses: {
		put: 'users/:userId/courses',
		args: ['userId', 'options', 'requestObject'],
		query: ['external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /users/:userid/coursesUnassign
	/** Unassigns one or more courses (max. 10/request) from a user. */
	unassignCourses: {
		put: 'users/:userId/coursesUnassign',
		args: ['userId', 'options', 'requestObject'],
		query: ['external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /users/:userid/curricula
	/** Assigns one or more Learning Paths (max. 10/request) to a user. */
	assignCurricula: {
		put: 'users/:userId/curricula',
		args: ['userId', 'options', 'requestObject'],
		query: ['external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /users/:userid/curriculaUnassign
	/** Unassigns one or more Learning Paths (max. 10/request) from a user. */
	unassignCurricula: {
		put: 'users/:userId/curriculaUnassign',
		args: ['userId', 'options', 'requestObject'],
		query: ['external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /users/:userid/lectures
	/** Adds or edits lecture progress for a user enrolled in a course. Up to 10 lectures per request, all from the same course. If any lecture fails validation, nothing is updated. */
	editLectureProgress: {
		put: 'users/:userId/lectures',
		args: ['userId', 'options', 'requestObject'],
		query: ['external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region Deprecated aliases
	// These methods moved to api.jobs, api.units and api.aboves.
	// They still work here for backward compatibility and will be removed in a future major version.

	/** @deprecated Use api.jobs.createJob(jobDetails, callback). */
	addJob: jobs.createJob,

	/** @deprecated Use api.jobs.editJob(jobId, options, requestObj, callback). */
	editJob: jobs.editJob,

	/** @deprecated Use api.jobs.deleteJob(jobId, options, callback). */
	deleteJob: jobs.deleteJob,

	/** @deprecated Use api.jobs.listJobs(options, callback). */
	listJobs: jobs.listJobs,

	/** @deprecated Use api.units.editUnit(unitId, options, requestObject, callback). Here the body is options.request. */
	editUnit: {
		put: 'units/:unitId',
		args: ['unitId', 'options'],
		query: ['external_id', 'title'],
		body: (a) => a.options.request,
	},

	/** @deprecated Use api.units.createBulkUnits(units, callback). Here the units array is options.units. */
	createBulkUnits: {
		post: 'units/bulk',
		args: ['options'],
		body: (a) => a.options.units,
	},

	/** @deprecated Use api.units.listUnits(options, callback). */
	listUnits: units.listUnits,

	/** @deprecated Use api.units.deleteUnit(unitId, options, callback). */
	deleteUnit: units.deleteUnit,

	/** @deprecated Use api.aboves.listAboveUnits(options, callback). */
	listAboveUnits: aboves.listAboveUnits,
	//#endregion
};
