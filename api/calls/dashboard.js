// Endpoint table for the dashboard module. See api/endpoint.js for the row format.
const { list } = require('../endpoint');

module.exports = {
	//#region GET /dashboard/users
	/** Returns a list of current users in your organization with a summary of their training performance. Can be called as getUsers(role, options, callback) or getUsers(options, callback) with options.role. */
	getUsers: {
		get: 'dashboard/users',
		// Also accepts (options) with options.role.
		args: (role, options) =>
			typeof role === 'object' && role !== null
				? { role: role.role, options: role }
				: { role, options },
		query: (a) => ({
			role: a.role || a.options.role || 'employee',
			external_id: a.options.external_id,
			aboveId: a.options.aboveId,
			unitId: a.options.unitId,
			jobId: a.options.jobId,
			search: a.options.search,
			start: a.options.start,
			limit: a.options.limit,
			sort: a.options.sort,
			order: a.options.order,
			includeResources: list(a.options.includeResources),
		}),
	},
	//#endregion

	//#region GET /dashboard/users/:userid/courses
	/** Returns a list of all courses a user is enrolled in with a summary of their total training and training information by course. */
	getUserCourses: {
		get: 'dashboard/users/:userid/courses',
		args: ['userid', 'options'],
		query: '*',
	},
	//#endregion

	//#region GET /dashboard/users/:userid/curriculums
	/** Returns a list of all curriculums a user is enrolled in with a summary of their total training and training information by curriculum. */
	getUserCurriculums: {
		get: 'dashboard/users/:userid/curriculums',
		args: ['userid', 'options'],
		query: '*',
	},
	//#endregion

	//#region GET /dashboard/users/:userid/curriculums
	/** @deprecated Misspelled. Use getUserCurriculums instead. */
	getUserCuriculums: {
		get: 'dashboard/users/:userid/curriculums',
		args: ['userid', 'options'],
		query: '*',
	},
	//#endregion

	//#region GET /dashboard/users/:userid/exams
	/** Returns a list of all exams a user has taken with information about their performance on each exam. */
	getUserExams: {
		get: 'dashboard/users/:userid/exams',
		args: ['userid', 'options'],
		query: '*',
	},
	//#endregion

	//#region GET /dashboard/users/:userid/ojts
	/** Returns a list of all on the job trainings a user has taken, along with information about their performance on each training. */
	getUserOJTS: {
		get: 'dashboard/users/:userid/ojts',
		args: ['userid', 'options'],
		query: '*',
	},
	//#endregion

	//#region GET /dashboard/users/:userid/summary
	/** Retrieves the dashboard summary information for a specific user. */
	getUserSummary: {
		get: 'dashboard/users/:userid/summary',
		args: ['userid', 'options'],
		query: '*',
	},
	//#endregion

	//#region GET /dashboard/users/:userid/manager
	/** Retrieves the manager dashboard information for a specific user. */
	getUserManagerDashboard: {
		get: 'dashboard/users/:userid/manager',
		args: ['userid', 'options'],
		query: '*',
	},
	//#endregion

	//#region GET /dashboard/courses
	/** Retrieves a list of all courses with their title, short description, and image. */
	getCourses: {
		get: 'dashboard/courses',
		// 2.x took (role). Anything that is not an options object is ignored.
		args: (options) => ({
			options: typeof options === 'object' && options !== null ? options : {},
		}),
		query: ['search', 'start', 'limit'],
	},
	//#endregion

	//#region GET /dashboard/courses/:courseid
	/** Retrieves a list of enrolled users in a course with a summary of information for every user. */
	getUsersEnrolledinCourse: {
		get: 'dashboard/courses/:courseid',
		args: ['courseid', 'options'],
		query: [
			'role',
			'aboveId',
			'unitId',
			'jobId',
			'search',
			'start',
			'limit',
			'sort',
			'order',
			'includeResources',
		],
		defaults: { role: 'employee' },
		format: { includeResources: list },
	},
	//#endregion

	//#region GET /dashboard/courses/:courseid/users/:userid
	/** Retrieves detailed information about a user's progress on a course, including progress, time spent, attempts, and exam scores for each lecture and exam. */
	getUsersDetailedCourseProgress: {
		get: 'dashboard/courses/:courseid/users/:userid',
		args: ['courseid', 'userid', 'options'],
		query: ['external_id'],
		defaults: { external_id: 'false' },
	},
	//#endregion

	//#region GET /dashboard/curriculums
	/** Get a list of curriculums. */
	getListofCurriculums: {
		get: 'dashboard/curriculums',
		args: ['options'],
		query: ['role'],
		defaults: { role: 'employee' },
	},
	//#endregion

	//#region GET /dashboard/curriculums/:curriculumid
	/** Returns a list of enrolled users in a curriculum with a summary of information for every user. */
	getEnrolledUsersInCurriculum: {
		get: 'dashboard/curriculums/:curriculumId',
		args: ['curriculumId', 'options'],
		query: [
			'role',
			'aboveId',
			'unitId',
			'jobId',
			'search',
			'start',
			'limit',
			'sort',
			'order',
			'includeResources',
		],
		defaults: { role: 'employee' },
		format: { includeResources: list },
	},
	//#endregion

	//#region GET /dashboard/curriculums/:curriculumid/users/:userid
	/** Returns detailed information about a user's progress on a curriculum for every single course of it. */
	getUsersCurriculumProgress: {
		get: 'dashboard/curriculums/:curriculumId/users/:userId',
		args: ['curriculumId', 'userId', 'options'],
		query: ['external_id', 'dropped_out'],
		defaults: { external_id: false },
	},
	//#endregion

	//#region GET /dashboard/exams
	/** Returns a list of all exams with title, image, and publishing date. */
	getListofExams: {
		get: 'dashboard/exams',
		args: ['options'],
		query: ['role'],
		defaults: { role: 'employee' },
	},
	//#endregion

	//#region GET /dashboard/exams/:examid
	/** Returns a list of all users for an exam with detailed information about every user's performance. */
	getEnrolledUsersInExam: {
		get: 'dashboard/exams/:examId',
		args: ['examId', 'options'],
		query: [
			'role',
			'aboveId',
			'unitId',
			'jobId',
			'search',
			'start',
			'limit',
			'sort',
			'order',
			'includeResources',
		],
		defaults: { role: 'employee' },
		format: { includeResources: list },
	},
	//#endregion
};
