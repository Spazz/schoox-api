// Endpoint table for the courses module. See api/endpoint.js for the row format.
const { list, json, onlyTrue } = require('../endpoint');

module.exports = {
	//#region GET /courses
	/** Retrieves a list of all courses with extended details. */
	getCourses: {
		get: 'courses',
		args: ['options'],
		query: [
			'userId',
			'search',
			'status',
			'skills',
			'ids',
			'courseExternalId',
			'start',
			'limit',
		],
		format: { skills: json, ids: list },
	},
	//#endregion

	//#region GET /courses/user/:userid
	/** Returns a list of courses enrolled and created by a specific user. */
	getUserCourses: {
		get: 'courses/user/:userId',
		args: ['userId', 'options'],
		query: [
			'external_id',
			'role',
			'status',
			'search',
			'enrolled',
			'category_id',
			'language',
			'start',
			'limit',
		],
		defaults: { external_id: 'false' },
	},
	//#endregion

	//#region GET /courses/categories?userId=[userid]
	/** Returns a list of course categories for a specific user. */
	getUserCourseCategories: {
		get: 'courses/categories',
		args: ['options'],
		query: ['external_id', 'role', 'userId'],
	},
	//#endregion

	//#region GET /courses/:courseid
	/** Returns extended details of a specific course. */
	getCourseDetails: {
		get: 'courses/:courseId',
		args: ['courseId', 'options'],
		query: ['userId', 'status'],
	},
	//#endregion

	//#region GET /courses/:courseid/students
	/** Returns a list of enrolled users in a course with their enrolled date, progress percentage, and time spent. */
	getCourseEnrolledUsers: {
		get: 'courses/:courseId/students',
		args: ['courseId', 'options'],
		query: [
			'start',
			'limit',
			'onlyCompleted',
			'completionStartDate',
			'completionEndDate',
		],
		format: { onlyCompleted: onlyTrue },
	},
	//#endregion

	//#region GET /courses/:courseid/lectures
	/** Returns a list of lectures in a course. You can retrieve a user's progress percentage, time spent, and number of views for each lecture by his/her Schoox ID. */
	getCourseLectures: {
		get: 'courses/:courseId/lectures',
		args: ['courseId', 'options'],
		query: ['userId'],
	},
	//#endregion

	//#region GET /courses/:courseid/exams
	/** Returns a list of exams in a course. You can retrieve the date of his/her last attempt, total score and points, as well as the passing or failure status for each exam by his/her Schoox ID. */
	getCourseExams: {
		get: 'courses/:courseId/exams',
		args: ['courseId', 'options'],
		query: ['userId'],
	},
	//#endregion

	//#region GET /courses/:courseid/coupons
	/** Returns a list of generated coupons for a specific course. */
	getCourseCoupons: {
		get: 'courses/:courseId/coupons',
		args: ['courseId'],
	},
	//#endregion

	//#region GET /courses/:courseid/coupons/:couponid
	/** Returns a list of a course's enrolled users for a specific coupon with each user's enrolled date, progress percentage, and time spent. */
	getCourseCouponEnrolledUsers: {
		get: 'courses/:courseId/coupons/:couponId',
		args: ['courseId', 'couponId'],
	},
	//#endregion

	//#region GET /courses/:courseid/invitations
	/** Returns a list of all invitations that have been sent for a particular course. */
	getCourseInvitations: {
		get: 'courses/:courseId/invitations',
		args: ['courseId'],
	},
	//#endregion

	//#region GET /courses/:courseId/skills
	/** Returns a list of all metrics related to a course. */
	getCourseSkills: {
		get: 'courses/:courseId/skills',
		args: ['courseId'],
	},
	//#endregion

	//#region PUT /courses/:courseid/completeByAdmin
	/** Marks a course as "completed by Admin". The user's course-progress will be updated, and several actions will be triggered such as awarding a course certificate, badge, and credits. Up to 10 user IDs can be sent per call. */
	completeCourseByAdmin: {
		put: 'courses/:courseId/completeByAdmin',
		args: ['courseId', 'options', 'requestObject'],
		query: ['externalIds', 'completedAt', 'courseExternalId'],
		body: (a) => {
			const body = a.requestObject || {};
			return {
				users: body.users || body.userIds,
				certificatePdfBase64: body.certificatePdfBase64,
			};
		},
	},
	//#endregion

	//#region PUT /courses/:courseid/issueCustomCertificate
	/** Issues a custom certificate for a specific course for a user. */
	issueCustomCertificate: {
		put: 'courses/:courseId/issueCustomCertificate',
		// Also accepts the 2.x form (courseId, requestObject).
		args: (...input) =>
			input.length === 2
				? { courseId: input[0], requestObject: input[1] }
				: { courseId: input[0], options: input[1], requestObject: input[2] },
		query: ['courseExternalId'],
		body: (a) => {
			const body = a.requestObject || {};
			return {
				users: body.users,
				certificatePdfBase64: body.certificatePdfBase64,
			};
		},
	},
	//#endregion

	//#region PUT /courses/:courseid/obligeToRetake
	/** Obliges a set of users to retake a course. */
	obligeToRetakeCourse: {
		put: 'courses/:courseId/obligeToRetake',
		args: ['courseId', 'requestObject'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /courses/:courseid/selfEnroll
	/** Enrolls one or more users (max. 10/request) in a course on their behalf, as if each user had self-enrolled from the course page. Each user must be allowed to self-enroll. Users who are not are reported as "failed". */
	selfEnrollUsers: {
		put: 'courses/:courseId/selfEnroll',
		args: ['courseId', 'options', 'requestObject'],
		query: ['externalIds', 'courseExternalId'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /courses/:courseid/selfUnenroll
	/** Unenrolls one or more users (max. 10/request) from a course they are self-enrolled in, as if each user had unenrolled from the course page. Assigned enrollments cannot be removed this way. */
	selfUnenrollUsers: {
		put: 'courses/:courseId/selfUnenroll',
		args: ['courseId', 'options', 'requestObject'],
		query: ['externalIds', 'courseExternalId'],
		body: 'requestObject',
	},
	//#endregion
};
