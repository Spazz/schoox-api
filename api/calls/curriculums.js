// Endpoint table for the curriculums module. See api/endpoint.js for the row format.
const { onlyTrue } = require('../endpoint');

module.exports = {
	//#region GET /curriculums
	/** Returns a list of all Learning Paths (curriculums). */
	listCurriculums: {
		get: 'curriculums',
		args: ['options'],
		query: ['userId', 'external_id', 'status', 'start', 'limit'],
	},
	//#endregion

	//#region GET /curriculums/user/:userid
	/** Returns a list of all Learning Paths (curriculums) for a specific user. */
	getUserCurriculums: {
		get: 'curriculums/user/:userId',
		args: ['userId', 'options'],
		query: ['external_id', 'status', 'start', 'limit'],
		// 2.x took (options) and listed curriculums. That form still works.
		redirect: (userId, options) =>
			typeof userId === 'object' && userId !== null && options === undefined
				? 'listCurriculums'
				: undefined,
	},
	//#endregion

	//#region GET /curriculums/:curriculumid
	/** Returns extended details of a specific curriculum. A user's progress percentage, time spent, and enrollment date can be retrieved by his/her Schoox ID. */
	getCurriculumDetails: {
		get: 'curriculums/:curriculumId',
		args: ['curriculumId', 'options'],
		query: ['userId', 'anyLanguage'],
	},
	//#endregion

	//#region GET /curriculums/:curriculumid/students
	/** Returns a list of a curriculum's users with details. */
	getCurriculumStudents: {
		get: 'curriculums/:curriculumId/students',
		args: ['curriculumId', 'options'],
		query: [
			'start',
			'limit',
			'onlyCompleted',
			'completionStartDate',
			'completionEndDate',
		],
		format: { onlyCompleted: onlyTrue },
		// The API answers "No students found" as plain text.
		response: (body) => (typeof body === 'string' ? [] : body),
	},
	//#endregion

	//#region PUT /curriculums/:curriculumid/completeByAdmin
	/** Marks a curriculum as "completed by Admin" and triggers several actions, such as awarding a curriculum certificate, badge, credits, and updating user's curriculum progress if needed. You can send up to 10 user IDs per call. */
	completeCurriculumByAdmin: {
		put: 'curriculums/:curriculumId/completeByAdmin',
		args: ['curriculumId', 'users', 'options'],
		query: ['externalIds', 'completedAt'],
		body: (a) => (Array.isArray(a.users) ? { users: a.users } : a.users),
	},
	//#endregion

	//#region GET /curriculums/courses
	/** Returns which Courses belong to which Learning Paths, one row per Learning Path and Course pair. Rows are ordered by curriculum_id, then course_id. Page until a response returns fewer than limit rows. */
	listCurriculumCourses: {
		get: 'curriculums/courses',
		args: ['options'],
		query: ['start', 'limit', 'status', 'courseId', 'curriculumId'],
	},
	//#endregion

	//#region PUT /curriculums/:curriculumid/obligeToRetake
	/** Obliges a set of users to retake a Learning Path. You can send up to 10 user IDs per call. */
	obligeToRetakeCurriculum: {
		put: 'curriculums/:curriculumId/obligeToRetake',
		args: ['curriculumId', 'requestObject'],
		body: 'requestObject',
	},
	//#endregion
};
