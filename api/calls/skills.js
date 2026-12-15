// Endpoint table for the skills module. See api/endpoint.js for the row format.

module.exports = {
	//#region GET /skills
	/** Returns a list of all custom and system academy skills. */
	listSkills: {
		get: 'skills',
		args: ['options'],
		query: ['typeId', 'search', 'external_id', 'start', 'limit'],
	},
	//#endregion

	//#region GET /skills/:skillid/courses
	/** Returns a list of all courses related to an active skill. */
	getSkillCourses: {
		get: 'skills/:skillId/courses',
		args: ['skillId', 'options'],
		query: ['start', 'limit'],
	},
	//#endregion

	//#region GET /skills/:skillid/jobs
	/** Returns a list of all jobs related to an active skill. */
	getSkillJobs: {
		get: 'skills/:skillId/jobs',
		args: ['skillId', 'options'],
		query: ['start', 'limit'],
	},
	//#endregion

	//#region GET /skills/assessments/:assessmentid
	/** Retrieves details about a specific skill assessment. */
	getSkillAssessmentDetails: {
		get: 'skills/assessments/:assessmentId',
		args: ['assessmentId'],
	},
	//#endregion

	//#region POST /skills
	/** Creates a new custom skill and adds it to the academy, or adds a system skill to the academy. Max 50 skills per request. */
	createSkills: {
		post: 'skills',
		args: ['requestObject'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /skills/:groupid/group
	/** Groups skills. */
	groupSkills: {
		put: 'skills/:groupId/group',
		args: ['groupId', 'requestObject'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /skills/:groupid/group/edit
	/** Edits a group of skills. */
	editSkillsGroup: {
		put: 'skills/:groupId/group/edit',
		args: ['groupId', 'requestObject'],
		body: 'requestObject',
	},
	//#endregion

	//#region DELETE /skills/:groupid/group
	/** Deletes a group of skills of your academy, together with its skills assignments. */
	deleteSkillsGroup: {
		delete: 'skills/:groupId/group',
		args: ['groupId'],
	},
	//#endregion

	//#region PUT /skills/:skillid
	/** Edits a custom skill. */
	editSkill: {
		put: 'skills/:skillId',
		args: ['skillId', 'options', 'requestObject'],
		query: ['title'],
		body: 'requestObject',
	},
	//#endregion

	//#region DELETE /skills/:skillid
	/** Deletes a skill. */
	deleteSkill: {
		delete: 'skills/:skillId',
		args: ['skillId', 'options'],
		query: ['title'],
	},
	//#endregion

	//#region PUT /skills/:skillid/job/:jobid
	/** Connects a skill to a job. */
	connectSkillToJob: {
		put: 'skills/:skillId/job/:jobId',
		args: ['skillId', 'jobId', 'options', 'requestObject'],
		query: ['external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /skills/job/:jobid/bulk
	/** Connects multiple skills to a job. */
	connectSkillsToJob: {
		put: 'skills/job/:jobId/bulk',
		args: ['jobId', 'options', 'requestObject'],
		query: ['external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /skills/jobs/bulk
	/** Connects multiple skills to multiple jobs. */
	connectSkillsToJobs: {
		put: 'skills/jobs/bulk',
		args: ['options', 'requestObject'],
		query: ['external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region GET /skills/jobs/:jobid
	/** Returns job information with its associated skills. */
	getJobSkills: {
		get: 'skills/jobs/:jobId',
		args: ['jobId'],
	},
	//#endregion

	//#region POST /skills/:skillid/users/:userid
	/** Creates the association between a specific skill and a user. */
	connectSkillToUser: {
		post: 'skills/:skillId/users/:userId',
		args: ['skillId', 'userId', 'options'],
		query: ['external_id'],
	},
	//#endregion

	//#region POST /skills/users/bulk
	/** Creates the association between multiple skills and multiple users. */
	connectSkillsToUsers: {
		post: 'skills/users/bulk',
		args: ['options', 'requestObject'],
		query: ['external_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region GET /skills/:skillid/users/:userid/skillAssessments
	/** Retrieves all assessment details and the combined score for a specific skill achieved by a user. */
	getUserSkillAssessments: {
		get: 'skills/:skillId/users/:userId/skillAssessments',
		args: ['skillId', 'userId'],
	},
	//#endregion

	//#region DELETE /skills/:skillid/users/:userid
	/** Deletes the association between a specific skill and a user. */
	removeSkillFromUser: {
		delete: 'skills/:skillId/users/:userId',
		args: ['skillId', 'userId', 'options'],
		query: ['external_id'],
	},
	//#endregion

	//#region GET /skills/users/:userid
	/** Retrieves all skills associated with a specific user. */
	getUserSkills: {
		get: 'skills/users/:userId',
		args: ['userId', 'options'],
		query: ['external_id'],
	},
	//#endregion

	//#region PUT /skills/:skillid/course/:courseid
	/** Connects a skill to a course. */
	connectSkillToCourse: {
		put: 'skills/:skillId/course/:courseId',
		args: ['skillId', 'courseId'],
	},
	//#endregion

	//#region PUT /skills/:groupid/jobGroup/:jobid
	/** Connects a group of skills to a job. */
	connectSkillGroupToJob: {
		put: 'skills/:groupId/jobGroup/:jobId',
		args: ['groupId', 'jobId'],
	},
	//#endregion

	//#region PUT /skills/:groupid/courseGroup/:courseid
	/** Connects a group of skills to a course. */
	connectSkillGroupToCourse: {
		put: 'skills/:groupId/courseGroup/:courseId',
		args: ['groupId', 'courseId'],
	},
	//#endregion

	//#region PUT /skills/:jobid/jobSkillsAssessment/:userid
	/** Assesses the job skills of a user. */
	assessUserJobSkills: {
		put: 'skills/:jobId/jobSkillsAssessment/:userId',
		args: ['jobId', 'userId', 'options', 'requestObject'],
		query: ['external_id', 'is_email', 'title', 'type_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /skills/:skillid/skillAssessment/:userid
	/** Assesses one skill of a user. */
	assessUserSkill: {
		put: 'skills/:skillId/skillAssessment/:userId',
		args: ['skillId', 'userId', 'options', 'requestObject'],
		query: ['external_id', 'is_email', 'type_id'],
		body: 'requestObject',
	},
	//#endregion

	//#region DELETE /skills/:skillid/group/:groupid
	/** Removes a skill from a group. */
	ungroupSkill: {
		delete: 'skills/:skillId/group/:groupId',
		args: ['skillId', 'groupId'],
	},
	//#endregion

	//#region DELETE /skills/:skillid/course/:courseid
	/** Unlinks a skill from a course. */
	unlinkSkillFromCourse: {
		delete: 'skills/:skillId/course/:courseId',
		args: ['skillId', 'courseId'],
	},
	//#endregion

	//#region DELETE /skills/:skillid/job/:jobid
	/** Unlinks a skill from a job. */
	unlinkSkillFromJob: {
		delete: 'skills/:skillId/job/:jobId',
		args: ['skillId', 'jobId'],
	},
	//#endregion
};
