module.exports = function (schoox) {
	return {
		//#region GET /skills
		/**
		 * Returns a list of all custom and system academy skills.
		 *
		 * @param {Object}      [options]               Optional parameters.
		 * @param {number}      [options.typeId]        Filter the skills by metric type ID.
		 * @param {string}      [options.search]        Search term.
		 * @param {string}      [options.external_id]   Skill external ID.
		 * @param {number}      [options.start]         Starting position.
		 * @param {number}      [options.limit]         Number of skills to return per request, up to a maximum of 100. Defaults to 100.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Array}       callback.body           Response body containing the list of skills.
		 */
		listSkills: function (options, callback) {
			options = options || {};

			const req = {
				typeId: options.typeId,
				search: options.search,
				external_id: options.external_id,
				start: options.start,
				limit: options.limit,
			};

			schoox._get('skills', req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /skills/:skillid/courses
		/**
		 * Returns a list of all courses related to an active skill.
		 *
		 * @param {number}      skillId                 The ID of the skill.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {number}      [options.start]         Starting position.
		 * @param {number}      [options.limit]         Number of courses to return per request, up to a maximum of 100. Defaults to 100.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Array}       callback.body           Response body containing the list of courses.
		 */
		getSkillCourses: function (skillId, options, callback) {
			options = options || {};

			const req = {
				start: options.start,
				limit: options.limit,
			};

			schoox._get(`skills/${skillId}/courses`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /skills/:skillid/jobs
		/**
		 * Returns a list of all jobs related to an active skill.
		 *
		 * @param {number}      skillId                 The ID of the skill.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {number}      [options.start]         Starting position.
		 * @param {number}      [options.limit]         Number of jobs to return per request, up to a maximum of 100. Defaults to 100.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Array}       callback.body           Response body containing the list of jobs.
		 */
		getSkillJobs: function (skillId, options, callback) {
			options = options || {};

			const req = {
				start: options.start,
				limit: options.limit,
			};

			schoox._get(`skills/${skillId}/jobs`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /skills/assessments/:assessmentid
		/**
		 * Retrieves details about a specific skill assessment.
		 *
		 * @param {number}      assessmentId            The ID of the assessment.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the assessment details.
		 */
		getSkillAssessmentDetails: function (assessmentId, callback) {
			schoox._get(
				`skills/assessments/${assessmentId}`,
				{},
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region POST /skills
		/**
		 * Creates a new custom skill and adds it to the academy, or adds a system skill to the academy. Max 50 skills per request.
		 *
		 * @param {Object|Array}    requestObject                       A skill object, or an array of them.
		 * @param {string}          requestObject.title                 Required, title of the skill.
		 * @param {string}          requestObject.external_id           External ID of the skill (up to 55 characters).
		 * @param {boolean}         [requestObject.isSystemSkill]       Whether this is a system skill.
		 * @param {number}          [requestObject.type_id]             Skill type ID.
		 * @param {number}          [requestObject.category_id]         Skill category ID.
		 * @param {string}          [requestObject.description]         Description of the skill.
		 * @param {Function}        callback                            Callback function to handle the response.
		 * @param {string}          callback.error                      Error message if any.
		 * @param {Object}          callback.body                       Response body containing the created skills.
		 */
		createSkills: function (requestObject, callback) {
			schoox._post('skills', {}, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /skills/:groupid/group
		/**
		 * Groups skills.
		 *
		 * @param {number}      groupId                     The ID of the skills group.
		 * @param {Object}      requestObject               Request object schema.
		 * @param {string}      requestObject.name          Required, name of the group.
		 * @param {Array}       requestObject.skills        Required, skill IDs.
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body. Empty on success (204).
		 */
		groupSkills: function (groupId, requestObject, callback) {
			schoox._put(
				`skills/${groupId}/group`,
				{},
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /skills/:groupid/group/edit
		/**
		 * Edits a group of skills.
		 *
		 * @param {number}      groupId                     The ID of the skills group.
		 * @param {Object}      requestObject               Request object schema.
		 * @param {string}      requestObject.name          Required, name of the group.
		 * @param {Array}       requestObject.skills        Required, skill IDs.
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body. Empty on success (204).
		 */
		editSkillsGroup: function (groupId, requestObject, callback) {
			schoox._put(
				`skills/${groupId}/group/edit`,
				{},
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region DELETE /skills/:groupid/group
		/**
		 * Deletes a group of skills of your academy, together with its skills assignments.
		 *
		 * @param {number}      groupId                 The ID of the skills group.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		deleteSkillsGroup: function (groupId, callback) {
			schoox._delete(`skills/${groupId}/group`, {}, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /skills/:skillid
		/**
		 * Edits a custom skill.
		 *
		 * @param {number}      skillId                             The ID of the skill, or its title.
		 * @param {Object}      [options]                           Optional parameters.
		 * @param {boolean}     [options.title]                     Sets whether the skillId given is the title of the skill. By default, the value is "false".
		 * @param {Object}      requestObject                       Request object schema.
		 * @param {string}      requestObject.title                 Required, title of the skill.
		 * @param {boolean}     [requestObject.isSystemSkill]       Whether this is a system skill.
		 * @param {number}      [requestObject.type_id]             Skill type ID.
		 * @param {number}      [requestObject.category_id]         Skill category ID.
		 * @param {string}      [requestObject.description]         Description of the skill.
		 * @param {Function}    callback                            Callback function to handle the response.
		 * @param {string}      callback.error                      Error message if any.
		 * @param {Object}      callback.body                       Response body containing the result of the operation.
		 */
		editSkill: function (skillId, options, requestObject, callback) {
			options = options || {};

			const req = {
				title: options.title,
			};

			schoox._put(
				`skills/${skillId}`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region DELETE /skills/:skillid
		/**
		 * Deletes a skill.
		 *
		 * @param {number}      skillId                 The ID of the skill, or its title.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.title]         Sets whether the skillId given is the title of the skill. By default, the value is "false".
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		deleteSkill: function (skillId, options, callback) {
			options = options || {};

			const req = {
				title: options.title,
			};

			schoox._delete(`skills/${skillId}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /skills/:skillid/job/:jobid
		/**
		 * Connects a skill to a job.
		 *
		 * @param {number}      skillId                     The ID of the skill.
		 * @param {number}      jobId                       The ID of the job, or its external ID.
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.external_id]       Sets whether the jobId given is the external_id of the job. By default, the value is "false".
		 * @param {Object}      [requestObject]             Request object schema.
		 * @param {number}      [requestObject.weight]      Weight of the skill for the job.
		 * @param {number}      [requestObject.levelId]     Level ID.
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body. Empty on success (204).
		 */
		connectSkillToJob: function (
			skillId,
			jobId,
			options,
			requestObject,
			callback,
		) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(
				`skills/${skillId}/job/${jobId}`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /skills/job/:jobid/bulk
		/**
		 * Connects multiple skills to a job.
		 *
		 * @param {number}          jobId                       The ID of the job, or its external ID.
		 * @param {Object}          [options]                   Optional parameters.
		 * @param {boolean}         [options.external_id]       Sets whether the jobId given is the external_id of the job. By default, the value is "false".
		 * @param {Object|Array}    requestObject               A skill entry, or an array of them, e.g. [{ skillId: 1, weight: 20, levelId: 10 }]
		 * @param {Function}        callback                    Callback function to handle the response.
		 * @param {string}          callback.error              Error message if any.
		 * @param {Object}          callback.body               Response body. Empty on success (204).
		 */
		connectSkillsToJob: function (jobId, options, requestObject, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(
				`skills/job/${jobId}/bulk`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /skills/jobs/bulk
		/**
		 * Connects multiple skills to multiple jobs.
		 *
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.external_id]       Sets whether the jobId values given are external IDs. By default, the value is "false".
		 * @param {Array}       requestObject               e.g. [{ jobId: 1234, skills: [{ skillId: 1, weight: 100 }] }, ...]
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body containing the result of the operation.
		 */
		connectSkillsToJobs: function (options, requestObject, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(
				'skills/jobs/bulk',
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region GET /skills/jobs/:jobid
		/**
		 * Returns job information with its associated skills.
		 *
		 * @param {number}      jobId                   The ID of the job.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the job and its skills.
		 */
		getJobSkills: function (jobId, callback) {
			schoox._get(`skills/jobs/${jobId}`, {}, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /skills/:skillid/users/:userid
		/**
		 * Creates the association between a specific skill and a user.
		 *
		 * @param {number}      skillId                     The ID of the skill.
		 * @param {string}      userId                      The ID of the user, or their external ID.
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.external_id]       Sets whether the userId given is the external_id of the user. By default, the value is "false".
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body. Empty on success (204).
		 */
		connectSkillToUser: function (skillId, userId, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._post(
				`skills/${skillId}/users/${userId}`,
				req,
				undefined,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region POST /skills/users/bulk
		/**
		 * Creates the association between multiple skills and multiple users.
		 *
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.external_id]       Sets whether the userId values given are external IDs. By default, the value is "false".
		 * @param {Array}       requestObject               e.g. [{ userId: 1234, skills: [{ skillId: 1, weight: 100 }] }, ...]
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body. Empty on success (204).
		 */
		connectSkillsToUsers: function (options, requestObject, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._post(
				'skills/users/bulk',
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region GET /skills/:skillid/users/:userid/skillAssessments
		/**
		 * Retrieves all assessment details and the combined score for a specific skill achieved by a user.
		 *
		 * @param {number}      skillId                 The ID of the skill.
		 * @param {number}      userId                  The ID of the user.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the assessments.
		 */
		getUserSkillAssessments: function (skillId, userId, callback) {
			schoox._get(
				`skills/${skillId}/users/${userId}/skillAssessments`,
				{},
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region DELETE /skills/:skillid/users/:userid
		/**
		 * Deletes the association between a specific skill and a user.
		 *
		 * @param {number}      skillId                     The ID of the skill.
		 * @param {string}      userId                      The ID of the user, or their external ID.
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.external_id]       Sets whether the userId given is the external_id of the user. By default, the value is "false".
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body. Empty on success (204).
		 */
		removeSkillFromUser: function (skillId, userId, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._delete(
				`skills/${skillId}/users/${userId}`,
				req,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region GET /skills/users/:userid
		/**
		 * Retrieves all skills associated with a specific user.
		 *
		 * @param {string}      userId                      The ID of the user, or their external ID.
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.external_id]       Sets whether the userId given is the external_id of the user. By default, the value is "false".
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Array}       callback.body               Response body containing the user's skills.
		 */
		getUserSkills: function (userId, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._get(`skills/users/${userId}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /skills/:skillid/course/:courseid
		/**
		 * Connects a skill to a course.
		 *
		 * @param {number}      skillId                 The ID of the skill.
		 * @param {number}      courseId                The ID of the course.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		connectSkillToCourse: function (skillId, courseId, callback) {
			schoox._put(
				`skills/${skillId}/course/${courseId}`,
				{},
				undefined,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /skills/:groupid/jobGroup/:jobid
		/**
		 * Connects a group of skills to a job.
		 *
		 * @param {number}      groupId                 The ID of the skills group.
		 * @param {number}      jobId                   The ID of the job.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		connectSkillGroupToJob: function (groupId, jobId, callback) {
			schoox._put(
				`skills/${groupId}/jobGroup/${jobId}`,
				{},
				undefined,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /skills/:groupid/courseGroup/:courseid
		/**
		 * Connects a group of skills to a course.
		 *
		 * @param {number}      groupId                 The ID of the skills group.
		 * @param {number}      courseId                The ID of the course.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		connectSkillGroupToCourse: function (groupId, courseId, callback) {
			schoox._put(
				`skills/${groupId}/courseGroup/${courseId}`,
				{},
				undefined,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /skills/:jobid/jobSkillsAssessment/:userid
		/**
		 * Assesses the job skills of a user.
		 *
		 * @param {number}      jobId                           The ID of the job.
		 * @param {string}      userId                          The ID of the user, their external ID, or their email.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.external_id]           Sets whether the userId given is the external_id of the user.
		 * @param {boolean}     [options.is_email]              Sets whether the userId given is the email of the user.
		 * @param {boolean}     [options.title]                 Sets whether the skill IDs given are skill titles.
		 * @param {string}      [options.type_id]               Assessment score type. Accepted values "1" or "2".
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {string}      requestObject.comment           Required, assessment comment.
		 * @param {Array}       requestObject.skillsScore       Required, e.g. [{ id: 367, value: 10 }]
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body. Empty on success (204).
		 */
		assessUserJobSkills: function (
			jobId,
			userId,
			options,
			requestObject,
			callback,
		) {
			options = options || {};

			const req = {
				external_id: options.external_id,
				is_email: options.is_email,
				title: options.title,
				type_id: options.type_id,
			};

			schoox._put(
				`skills/${jobId}/jobSkillsAssessment/${userId}`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /skills/:skillid/skillAssessment/:userid
		/**
		 * Assesses one skill of a user.
		 *
		 * @param {number}      skillId                         The ID of the skill.
		 * @param {string}      userId                          The ID of the user, their external ID, or their email.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.external_id]           Sets whether the userId given is the external_id of the user.
		 * @param {boolean}     [options.is_email]              Sets whether the userId given is the email of the user.
		 * @param {string}      [options.type_id]               Assessment score type. Accepted values "1" or "2".
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {string}      requestObject.comment           Required, assessment comment.
		 * @param {number}      requestObject.score             Required, assessment score.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body. Empty on success (204).
		 */
		assessUserSkill: function (
			skillId,
			userId,
			options,
			requestObject,
			callback,
		) {
			options = options || {};

			const req = {
				external_id: options.external_id,
				is_email: options.is_email,
				type_id: options.type_id,
			};

			schoox._put(
				`skills/${skillId}/skillAssessment/${userId}`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region DELETE /skills/:skillid/group/:groupid
		/**
		 * Removes a skill from a group.
		 *
		 * @param {number}      skillId                 The ID of the skill.
		 * @param {number}      groupId                 The ID of the skills group.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		ungroupSkill: function (skillId, groupId, callback) {
			schoox._delete(
				`skills/${skillId}/group/${groupId}`,
				{},
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region DELETE /skills/:skillid/course/:courseid
		/**
		 * Unlinks a skill from a course.
		 *
		 * @param {number}      skillId                 The ID of the skill.
		 * @param {number}      courseId                The ID of the course.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		unlinkSkillFromCourse: function (skillId, courseId, callback) {
			schoox._delete(
				`skills/${skillId}/course/${courseId}`,
				{},
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region DELETE /skills/:skillid/job/:jobid
		/**
		 * Unlinks a skill from a job.
		 *
		 * @param {number}      skillId                 The ID of the skill.
		 * @param {number}      jobId                   The ID of the job.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		unlinkSkillFromJob: function (skillId, jobId, callback) {
			schoox._delete(
				`skills/${skillId}/job/${jobId}`,
				{},
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion
	};
};
