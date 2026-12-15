// Endpoint table for the exams module. See api/endpoint.js for the row format.

module.exports = {
	//#region GET /exams
	/** Returns a list of all academy exams with extended details. */
	getAcademyExams: {
		get: 'exams',
		args: ['options'],
		query: ['start', 'limit'],
	},
	//#endregion

	//#region GET /exams/:examid/students
	/** Returns a list of all users that are enrolled in an exam with their best performance statistics. */
	getEnrolledUsersInExam: {
		get: 'exams/:examId/students',
		args: ['examId', 'options'],
		query: ['start', 'limit'],
	},
	//#endregion

	//#region GET /exams/:examid/students/:userid
	/** Returns detailed performance statistics of an exam for a specific user. */
	getExamPerformanceForUser: {
		get: 'exams/:examId/students/:userId',
		args: ['examId', 'userId'],
	},
	//#endregion
};
