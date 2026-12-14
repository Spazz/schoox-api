module.exports = function (schoox) {
	return {
		//#region GET /users

		/**
		 * Retrieves a list of academy users based on the specified role.
		 *
		 * @param {Object}     [options]                    Optional parameters.
		 * @param {string}     [options.role=employee]      Role of the users. Available values are: "employee", "customer", "instructor", and "member". Defaulted to employee
		 * @param {boolean}    [options.past]               Specify as "true" to list past employees if the given role is "employee". Default value is "false".
		 * @param {string}     [options.search]             Search by user's firstname or lastname.
		 * @param {number}     [options.aboveId]            Above Unit's ID.
		 * @param {number}     [options.unitId]             Unit's ID.
		 * @param {number}     [options.jobId]              Job's ID.
		 * @param {number}     [options.start]              Starting position.
		 * @param {number}     [options.limit]              Number of users to return per request, up to a maximum of 100. Default value is 100.
		 * @param {Function}   callback                     Callback function to handle the response.
		 * @param {string}     callback.error               Error message if any.
		 * @param {Object}     callback.body                Response body containing the list of users.
		 *
		 */

		getUsers: function (options, callback) {
			options = options || {};

			const req = {
				role: options.role || 'employee',
				past: options.past,
				search: options.search,
				aboveId: options.aboveId,
				unitId: options.unitId,
				jobId: options.jobId,
				start: options.start,
				limit: options.limit,
			};

			schoox._get('users', req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /users/:userid

		/**
		 * Retrieves details of a specific user.
		 *
		 * @param {string}     userid                       The ID of the user.
		 * @param {Object}     options                      Optional parameters.
		 * @param {string}     [options.external_id=false]  Sets whether the ID given is the external_id of the user. By default, the value is "false".
		 * @param {boolean}    [options.is_email]           Sets whether the ID given is the user's email address. By default, the value is "false".
		 * @param {Function}   callback                     Callback function to handle the response.
		 * @param {string}     callback.error               Error message if any.
		 * @param {Object}     callback.body                Response body containing the details of the user.
		 *
		 */
		getUserDetails: function (userid, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id || 'false',
				is_email: options.is_email,
			};

			schoox._get(`users/${userid}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /users/:userid/badges
		/**
		 * Returns a list of user's academy badges.
		 *
		 * @param {string}     userid                       The ID of the user.
		 * @param {Object}     options                      Optional parameters.
		 * @param {string}     [options.external_id]  		Sets whether the ID given is the external_id of the user. By default, the value is "false".
		 * @param {Function}   callback                     Callback function to handle the response.
		 * @param {string}     callback.error               Error message if any.
		 * @param {Object}     callback.body                Response body containing the list of badges.
		 *
		 */

		getuserBadges: function (userid, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};
			schoox._get(`users/${userid}/badges`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /users
		/** TODO: Finish the documentation here. Specifically the Jobs section.
		 * Creates and adds a user to the academy. Password is a mandatory field in order to create a user. If it is omitted, the user will be added through an academy invitation. Email, username or an external id are mandatory fields.
		 * Review the API documentation for more information regarding the details of this method.
		 *
		 * @param {Object}	userDetails			          Details of the user to be created.
		 * @param {string}	[userDetails.username]        Username of the user.
		 * @param {string}	[userDetails.firstname]       First name of the user.
		 * @param {string}	[userDetails.middlename]      Middle name of the user.
		 * @param {string}	[userDetails.lastname]        Last name of the user.
		 * @param {string}  [userDetails.password]        Password of the user.
		 * @param {base64}  [userDetails.profile_picture] Base64 encoded profile picture of the user.
		 * @param {boolean} [userDetails.welcomeEmail]    True/False to send welcome email to the user.
		 * @param {array}   [userDetails.roles]           Roles the employee should be added to. Available values are: "employee", "customer", "instructor", and "member"
		 * @param {string}	[userDetails.email]           Email of the user.
		 * @param {array}   [userDetails.external_ids]    External IDs.
		 * @param {array}   [userDetails.above_ids]       Above Unit IDs.
		 * @param {array}   [userDetails.unit_ids]        Unit IDs.
		 * @param {array}   [userDetails.jobs]            Arrays of jobs.
		 * @param {number}	[userDetails.jobs.unit_id]    Unit ID the job is assigned to.
		 * @param {array}	[userDetails.jobs.jobs]       Job IDs
		 * @param {string}	[userDetails.language]        Language of the user. See the official API documentation for available languages.
		 * @param {string}  [userDetails.hired_date]      Format: YYYY-MM-DD.
		 * @param {string}  [userDetails.employee_type]   Employee type of the user.
		 * @param {string}  [userDetails.employee_number] Employee number of the user.
		 * @param {Array}   [userDetails.custom_fields]   Array of custom fields.
		 * @param {Object}	callback					  Callback function to handle the response.
		 * @param {string}	callback.error				  Error message if any.
		 * @param {Object}	callback.body				  Response body containing the details of the created user
		 *
		 */
		createandAddUser: function (userDetails, callback) {
			//TODO: Add checks to confirm all relevant information is provided before making call.
			//TODO: How do I return an error if information isn't provided?
			// I do this by returning callback(" <field name missing> missing");

			// For several users at once use createBulkUsers. To invite instead, use inviteUser or inviteBulkUsers.

			schoox._post('users', {}, userDetails, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /users/:userid
		/**
		 * Edits the details of a specific user.
		 *
		 * @param {string}      userid                         The ID of the user.
		 * @param {Object}      [options]                      Optional parameters
		 * @param {string}      [options.external_id]          Sets whether the ID given is the external_id of the user. By default, the value is "false".
		 * @param {Object}      userData                       Object of all values you want updated on the user.
		 * @param {string}      [userData.username]            Username of the user.
		 * @param {string}      [userData.firstname]           First name of the user.
		 * @param {string}      [userData.middlename]          Middle name of the user.
		 * @param {string}      [userData.lastname]            Last name of the user.
		 * @param {string}      [userData.password]            Password of the user.
		 * @param {string}      [userData.profile_picture]     Base64 encoded profile picture
		 * @param {Function}    callback                       Callback function to handle the response.
		 * @param {string}      callback.error                 Error message if any.
		 * @param {Object}      callback.body                  Response body containing the details of the updated user.
		 *
		 */
		editUser: function (userid, options, userData, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(`users/${userid}`, req, userData, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region DELETE /users/:userid
		/**
		 * Deletes a specific user.
		 *
		 * @param {string}      userid                         The ID of the user.
		 * @param {Object}      [options]                      Optional parameters.
		 * @param {string}      [options.external_id]          Sets whether the ID given is the external.
		 * @param {Function}    callback                       Callback function to handle the response.
		 * @param {string}      callback.error                 Error message if any.
		 * @param {Object}      callback.body                  Response body containing the details of the deleted user.
		 *
		 */
		removeUser: function (userid, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._delete(`users/${userid}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /users/:userid/reactivate
		/**
		 * Reactivates a Past Employee as Employee. You can use the User Id or his/her external_id.
		 *
		 * @param {string}    userid                   The ID of the user.
		 * @param {Object}    [options]                Optional parameters.
		 * @param {string}    [options.external_id]    Sets whether the ID given is the external.
		 * @param {Function}  callback                 Callback function to handle the response.
		 * @param {string}    callback.error           Error message if any.
		 * @param {Object}    callback.body            Response body. Empty on success (204).
		 *
		 */

		reactivateUser: function (userid, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(
				`users/${userid}/reactivate`,
				req,
				undefined,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /users/:userid/roles

		/**
		 * Edit the roles of a given user. Available roles are: admin, training_manager, content_manager, professional_instructor, hourly_worker.
		 *
		 * @param {string}    userid                     Users ID.
		 * @param {Object}    options                    Additional parameters.
		 * @param {string}    [options.external_id]      Sets whether the ID given is the external.
		 * @param {array}     options.roles              Array of roles.
		 * @param {Function}  callback                   Callback function to handle the response.
		 * @param {string}    callback.error             Error message if any.
		 * @param {Object}    callback.body              Response body containing the details of the updated user.
		 *
		 */

		updateUsersRoles: function (userid, options, callback) {
			options = options || {};

			const options1 = {
				external_id: options.external_id,
			};

			const req = options.roles;

			schoox._put(
				`users/${userid}/roles`,
				options1,
				req,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /users/:userid/jobs

		/**
		 * Edit the jobs of a given user by an array of units/above units & their job Ids. User must be previously assigned to the specified units & above units.
		 *
		 * @param {string} 		userid                   	Users id.
		 * @param {object} 		options                  	Additional parameters.
		 * @param {string} 		options.external_id      	Sets whether the ID given is the external.
		 * @param {array}		options.jobs              	Array of jobs and which unit/above unit to attach the job to [{unit: 2002, jobs: 7160}, ...].
		 * @param {Function} 	callback               		Callback function to handle the response.
		 * @param {string} 		callback.error           	Error message if any.
		 * @param {Object} 		callback.body            	Response body containing the details of the updated user.
		 *
		 */

		updateUsersJobs: function (userid, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			const reqObj = options.jobs;

			schoox._put(`users/${userid}/jobs`, req, reqObj, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /users/:userid/units
		/**
		 * Adds Units to a given User by an array of Unit Ids.
		 *
		 * @param {Integer}		userId					ID of the user you want to add units to.
		 * @param {Object} 		options					Optional parameters.
		 * @param {boolean} 	options.external_id		Sets whether the id given is the extenral_id of the User. By default, the value is "false".
		 * @param {boolean} 	options.title			Sets whether the id given are the titles of the Units. By default, the value is "false".
		 * @param {Array} 		options.units			Array of Unit IDs you want added to the User
		 *
		 */
		addUnitsToUser: function (userId, options, callback) {
			options = options || {};

			const params = {
				external_id: options.external_id,
				title: options.title,
			};

			const reqObj = options.units;

			schoox._put(
				`users/${userId}/units`,
				params,
				reqObj,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /users/:userid/aboves
		/**
		 * Adds Above Units to a given User by an array of Unit Ids.
		 *
		 * @param {String}  userId          Required, userID of the user you want to update above units on
		 * @param {Array}   aboveUnits      Required, above units you want to add to the user
		 * @param {Object}  [options]				Optional parameters.
		 * @param {boolean} [options.external_id]	Sets whether the userId given is the external_id of the User.
		 * @param {boolean} [options.title]			Sets whether the values given are the titles of the Above Units.
		 * @callback		complete
		 * @memberof        Schoox
		 * @method          addAboveUnitstoUser
		 */
		addAboveUnitstoUser: function (userId, aboveUnits, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
				title: options.title,
			};

			schoox._put(
				`users/${userId}/aboves`,
				req,
				aboveUnits,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region GET /users/:eventid/events
		/**
		 * Checks whether users (max. 10/request) are registered in a future Event.
		 *
		 * @deprecated This endpoint is no longer in the Schoox API documentation and may be removed.
		 * @param {string}    eventid           Required, ID of the event you want to check.
		 * @param {array}     userIDs           Array of user IDs to check.
		 * @param {Function}  callback          Callback function to handle the response.
		 * @param {string}    callback.error    Error message if any.
		 * @param {Object}    callback.body     Response body containing the result of the operation.
		 */

		getRegisteredUsersFutureEvents: function (eventid, userIDs, callback) {
			const users = {
				userIds: userIDs,
			};

			schoox._get(`users/${eventid}/events`, users, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /users/bulk
		/**
		 * Creates and adds multiple users (maximum of 10) to the academy via a single request.
		 * Each user takes the same fields as createandAddUser. If a password is left out, that user is added through an academy invitation.
		 *
		 * @param {Array}       users                   Array of user objects, e.g. [{ firstname, lastname, roles, email, above_ids, unit_ids, jobs }, ...]
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the created users.
		 */
		createBulkUsers: function (users, callback) {
			schoox._post('users/bulk', {}, users, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /users/invite
		/**
		 * Adds a user through an academy invitation. An email is mandatory.
		 *
		 * @param {Object}      userDetails                 Details of the user to invite.
		 * @param {string}      userDetails.firstname       Required, first name of the user.
		 * @param {string}      userDetails.lastname        Required, last name of the user.
		 * @param {Array}       userDetails.roles           Required, roles of the user, e.g. ["employee"].
		 * @param {string}      userDetails.email           Email of the user.
		 * @param {Array}       [userDetails.above_ids]     Above Unit IDs to assign to the user.
		 * @param {Array}       [userDetails.unit_ids]      Unit IDs to assign to the user.
		 * @param {Array}       [userDetails.jobs]          Jobs to assign, e.g. [{ unit_id: 4, jobs: [2455] }, { above_id: 18, jobs: [1] }]
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body containing the invited user.
		 */
		inviteUser: function (userDetails, callback) {
			schoox._post('users/invite', {}, userDetails, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /users/bulk/invite
		/**
		 * Adds multiple users through academy invitations via a single request.
		 *
		 * @param {Array}       users                   Array of user objects, each with the same fields as inviteUser.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the invited users.
		 */
		inviteBulkUsers: function (users, callback) {
			schoox._post('users/bulk/invite', {}, users, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region DELETE /users/:userid/units/:unitid
		/**
		 * Removes a Unit from a given User.
		 *
		 * @param {string}      userId                  The ID of the user.
		 * @param {string}      unitId                  The ID of the unit, or its title.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.title]         Sets whether the unitId given is the title of the Unit. By default, the value is "false".
		 * @param {boolean}     [options.external_id]   Sets whether the userId given is the external_id of the User. By default, the value is "false".
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		removeUnitFromUser: function (userId, unitId, options, callback) {
			options = options || {};

			const req = {
				title: options.title,
				external_id: options.external_id,
			};

			schoox._delete(
				`users/${userId}/units/${unitId}`,
				req,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region DELETE /users/:userid/aboves/:aboveid
		/**
		 * Removes an Above Unit from a given User.
		 *
		 * @param {string}      userId                  The ID of the user.
		 * @param {string}      aboveId                 The ID of the above unit, or its title.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.title]         Sets whether the aboveId given is the title of the Above Unit. By default, the value is "false".
		 * @param {boolean}     [options.external_id]   Sets whether the userId given is the external_id of the User. By default, the value is "false".
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the result of the operation.
		 */
		removeAboveUnitFromUser: function (userId, aboveId, options, callback) {
			options = options || {};

			const req = {
				title: options.title,
				external_id: options.external_id,
			};

			schoox._delete(
				`users/${userId}/aboves/${aboveId}`,
				req,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /users/:userid/courses
		/**
		 * Assigns one or more courses (max. 10/request) to a user.
		 *
		 * @param {string}      userId                          The ID of the user, or their external ID.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.external_id]           Sets whether the userId given is the external_id of the User. By default, the value is "false".
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {Array}       requestObject.courses           Required, course IDs to assign.
		 * @param {number}      [requestObject.dueDays]         Days until the assignment is due.
		 * @param {string}      [requestObject.message]         Message sent to the user.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body. Empty on success (204).
		 */
		assignCourses: function (userId, options, requestObject, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(
				`users/${userId}/courses`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /users/:userid/coursesUnassign
		/**
		 * Unassigns one or more courses (max. 10/request) from a user.
		 *
		 * @param {string}      userId                          The ID of the user, or their external ID.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.external_id]           Sets whether the userId given is the external_id of the User. By default, the value is "false".
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {Array}       requestObject.courses           Required, course IDs to unassign.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body. Empty on success (204).
		 */
		unassignCourses: function (userId, options, requestObject, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(
				`users/${userId}/coursesUnassign`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /users/:userid/curricula
		/**
		 * Assigns one or more Learning Paths (max. 10/request) to a user.
		 *
		 * @param {string}      userId                          The ID of the user, or their external ID.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.external_id]           Sets whether the userId given is the external_id of the User. By default, the value is "false".
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {Array}       requestObject.curricula         Required, curriculum IDs to assign.
		 * @param {number}      [requestObject.dueDays]         Days until the assignment is due.
		 * @param {string}      [requestObject.message]         Message sent to the user.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body. Empty on success (204).
		 */
		assignCurricula: function (userId, options, requestObject, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(
				`users/${userId}/curricula`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /users/:userid/curriculaUnassign
		/**
		 * Unassigns one or more Learning Paths (max. 10/request) from a user.
		 *
		 * @param {string}      userId                          The ID of the user, or their external ID.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.external_id]           Sets whether the userId given is the external_id of the User. By default, the value is "false".
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {Array}       requestObject.curricula         Required, curriculum IDs to unassign.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body. Empty on success (204).
		 */
		unassignCurricula: function (userId, options, requestObject, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(
				`users/${userId}/curriculaUnassign`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region PUT /users/:userid/lectures
		/**
		 * Adds or edits lecture progress for a user enrolled in a course.
		 * Up to 10 lectures per request, all from the same course. If any lecture fails validation, nothing is updated.
		 *
		 * @param {string}      userId                          The ID of the user, or their external ID.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.external_id]           Sets whether the userId given is the external_id of the User. By default, the value is "false".
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {number}      requestObject.course_id         Required, the ID of the course.
		 * @param {Array}       requestObject.lectures          Required, e.g. [{ id: 40, progress: 100, total_time: 120 }]. total_time is in seconds.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body containing the result of the operation.
		 */
		editLectureProgress: function (userId, options, requestObject, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put(
				`users/${userId}/lectures`,
				req,
				requestObject,
				function (error, body) {
					callback(error, body);
				},
			);
		},
		//#endregion

		//#region Deprecated aliases
		// These methods moved to api.jobs, api.units and api.aboves.
		// They still work here for backward compatibility and will be removed in a future major version.

		/** @deprecated Use api.jobs.createJob(jobDetails, callback). */
		addJob: function (jobDetails, callback) {
			schoox.jobs.createJob(jobDetails, callback);
		},

		/** @deprecated Use api.jobs.editJob(jobId, options, requestObj, callback). */
		editJob: function (jobId, options, requestObj, callback) {
			schoox.jobs.editJob(jobId, options, requestObj, callback);
		},

		/** @deprecated Use api.jobs.deleteJob(jobId, options, callback). */
		deleteJob: function (jobId, options, callback) {
			schoox.jobs.deleteJob(jobId, options, callback);
		},

		/** @deprecated Use api.jobs.listJobs(options, callback). */
		listJobs: function (options, callback) {
			schoox.jobs.listJobs(options, callback);
		},

		/** @deprecated Use api.units.editUnit(unitId, options, requestObject, callback). Here the body is options.request. */
		editUnit: function (unitId, options, callback) {
			options = options || {};
			schoox.units.editUnit(unitId, options, options.request, callback);
		},

		/** @deprecated Use api.units.createBulkUnits(units, callback). Here the units array is options.units. */
		createBulkUnits: function (options, callback) {
			options = options || {};
			schoox.units.createBulkUnits(options.units, callback);
		},

		/** @deprecated Use api.units.listUnits(options, callback). */
		listUnits: function (options, callback) {
			schoox.units.listUnits(options, callback);
		},

		/** @deprecated Use api.units.deleteUnit(unitId, options, callback). */
		deleteUnit: function (unitId, options, callback) {
			schoox.units.deleteUnit(unitId, options, callback);
		},

		/** @deprecated Use api.aboves.listAboveUnits(options, callback). */
		listAboveUnits: function (options, callback) {
			schoox.aboves.listAboveUnits(options, callback);
		},
		//#endregion
	};
};
