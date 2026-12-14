module.exports = function (schoox) {
  return {
    //#region GET /curriculums

    /**
     * Returns a list of all Learning Paths (curriculums).
     *
     * @param {Object}     [options]               Optional parameters.
     * @param {number}     [options.userId]        User's ID you want to retrieve their learning path list view.
     * @param {boolean}    [options.external_id]   Sets whether the userId given is the external_id of the User. By default, the value is "false".
     * @param {string}     [options.status]        Learning Path status. Available values "active", "archived". Default is "active".
     * @param {number}     [options.start]         Starting position.
     * @param {number}     [options.limit]         Max size of retrieved Learning Paths.
     * @param {Function}   callback                Callback function to handle the response.
     * @param {string}     callback.error          Error message if any.
     * @param {Array}      callback.body           Response body containing the list of Learning Paths.
     */

    listCurriculums: function (options, callback) {
      options = options || {};

      const req = {
        userId: options.userId,
        external_id: options.external_id,
        status: options.status,
        start: options.start,
        limit: options.limit,
      };

      schoox._get(`curriculums`, req, function (error, body) {
        callback(error, body);
      });
    },
    //#endregion

    //#region GET /curriculums/user/:userid

    /**
     * Returns a list of all Learning Paths (curriculums) for a specific user.
     *
     * @param {number}     userId                  The Schoox ID of the user.
     * @param {Object}     [options]               Optional parameters.
     * @param {boolean}    [options.external_id]   Sets whether the userId given is the external_id of the User. By default, the value is "false".
     * @param {string}     [options.status]        Learning Path status. Available values "active", "archived". Default is "active".
     * @param {number}     [options.start]         Starting position.
     * @param {number}     [options.limit]         Max size of retrieved Learning Paths.
     * @param {Function}   callback                Callback function to handle the response.
     * @param {string}     callback.error          Error message if any.
     * @param {Array}      callback.body           Response body containing the list of the user's Learning Paths.
     */

    getUserCurriculums: function (userId, options, callback) {
      // Older versions used getUserCurriculums(options, callback) against GET /curriculums.
      if (typeof userId === 'object' && typeof options === 'function') {
        return this.listCurriculums(userId, options);
      }

      options = options || {};

      const req = {
        external_id: options.external_id,
        status: options.status,
        start: options.start,
        limit: options.limit,
      };

      schoox._get(`curriculums/user/${userId}`, req, function (error, body) {
        callback(error, body);
      });
    },
    //#endregion

    //#region GET /curriculums/:curriculumid

    /**
     * Returns extended details of a specific curriculum. A user's progress percentage, time spent, and enrollment date can be retrieved by his/her Schoox ID.
     *
     * @param {string}     curriculumId          The ID of the curriculum.
     * @param {Object}     [options]             Optional parameters.
     * @param {number}     [options.userId]      User's ID to retrieve his/her curriculum details.
     * @param {boolean}    [options.anyLanguage] When set to true, the call will return all courses regardless of language. By default, the value is "false".
     * @param {Function}   callback              Callback function to handle the response.
     * @param {string}     callback.error        Error message if any.
     * @param {Object}     callback.body         Response body containing the extended details of the curriculum.
     */
    getCurriculumDetails: function (curriculumId, options, callback) {
      options = options || {};

      const req = {
        userId: options.userId,
        anyLanguage: options.anyLanguage,
      };

      schoox._get(`curriculums/${curriculumId}`, req, function (error, body) {
        callback(error, body);
      });
    },
    //#endregion

    //#region GET /curriculums/:curriculumid/students

    /**
     * Returns a list of a curriculum's users with details.
     *
     * @param {string}     curriculumId                     The ID of the curriculum.
     * @param {Object}     [options]                        Optional parameters.
     * @param {number}     [options.start]                  Starting position.
     * @param {number}     [options.limit]                  Number of users to return per request, up to a maximum of 1,000. Defaults to 100.
     * @param {boolean}    [options.onlyCompleted]          Return only users that have completed the curriculum. Only sent when true.
     * @param {string}     [options.completionStartDate]    Return only users that have completed the curriculum after the given start date (format: YYYY-MM-DD). Needs onlyCompleted.
     * @param {string}     [options.completionEndDate]      Return only users that have completed the curriculum before the given end date (format: YYYY-MM-DD). Needs onlyCompleted.
     * @param {Function}   callback                         Callback function to handle the response.
     * @param {string}     callback.error                   Error message if any.
     * @param {Array}      callback.body                    Response body containing the list of curriculum users with details. An empty array when there are none.
     */

    getCurriculumStudents: function (curriculumId, options, callback) {
      options = options || {};

      const req = {
        start: options.start,
        limit: options.limit,
        // The API treats any value it receives, even false, as "only completed".
        onlyCompleted: options.onlyCompleted ? true : undefined,
        completionStartDate: options.completionStartDate,
        completionEndDate: options.completionEndDate,
      };

      schoox._get(
        `curriculums/${curriculumId}/students`,
        req,
        function (error, body) {
          // An empty page comes back as the plain text "No students found".
          if (!error && typeof body === 'string') {
            body = [];
          }

          callback(error, body);
        }
      );
    },
    //#endregion

    //#region PUT /curriculums/:curriculumid/completeByAdmin

    /**
     * Marks a curriculum as "completed by Admin" and triggers several actions, such as awarding a curriculum certificate, badge, credits, and updating user's curriculum progress if needed.
     * You can send up to 10 user IDs per call.
     *
     * @param {string}          curriculumId                            The ID of the curriculum.
     * @param {Array|Object}    users                                   Array of user IDs, or a request object.
     * @param {Array}           users.users                             Array of user IDs (when passing a request object).
     * @param {string}          [users.certificatePdfBase64]            A custom certificate PDF, encoded in base64, up to 5MB (when passing a request object).
     * @param {Object}          options                                 Query parameters.
     * @param {boolean}         options.externalIds                     Defines if the user IDs are external or not.
     * @param {string}          [options.completedAt]                   The date when the curriculum is marked as completed by the Admin, in YY-MM-DD date format.
     * @param {Function}        callback                                Callback function to handle the response.
     * @param {string}          callback.error                          Error message if any.
     * @param {Object}          callback.body                           Response body containing the result of marking the curriculum as completed.
     */

    completeCurriculumByAdmin: function (
      curriculumId,
      users,
      options,
      callback
    ) {
      options = options || {};

      const req = {
        externalIds: options.externalIds,
        completedAt: options.completedAt,
      };

      const requestObj = Array.isArray(users) ? { users: users } : users;

      schoox._put(
        `curriculums/${curriculumId}/completeByAdmin`,
        req,
        requestObj,
        function (error, body) {
          callback(error, body);
        }
      );
    },

    //#endregion

    //#region GET /curriculums/courses

    /**
     * Returns which Courses belong to which Learning Paths, one row per Learning Path and Course pair.
     * Rows are ordered by curriculum_id, then course_id. Page until a response returns fewer than limit rows.
     *
     * @param {Object}     [options]                Optional parameters.
     * @param {number}     [options.start]          Starting position, a row offset. Default 0.
     * @param {number}     [options.limit]          Number of pairs to return per request, up to a maximum of 1,000. Default 100.
     * @param {string}     [options.status]         Status of the Learning Paths. Available values "active", "archived". Default is "active".
     * @param {number}     [options.courseId]       Return only the pairs of this Course.
     * @param {number}     [options.curriculumId]   Return only the pairs of this Learning Path.
     * @param {Function}   callback                 Callback function to handle the response.
     * @param {string}     callback.error           Error message if any.
     * @param {Array}      callback.body            Response body containing the Learning Path and Course pairs.
     */

    listCurriculumCourses: function (options, callback) {
      options = options || {};

      const req = {
        start: options.start,
        limit: options.limit,
        status: options.status,
        courseId: options.courseId,
        curriculumId: options.curriculumId,
      };

      schoox._get(`curriculums/courses`, req, function (error, body) {
        callback(error, body);
      });
    },
    //#endregion

    //#region PUT /curriculums/:curriculumid/obligeToRetake

    /**
     * Obliges a set of users to retake a Learning Path. You can send up to 10 user IDs per call.
     *
     * @param {string}     curriculumId                     The ID of the curriculum.
     * @param {Object}     requestObject                    Request object schema.
     * @param {Array}      requestObject.users              Required, array of user IDs (max. 10).
     * @param {string}     [requestObject.due_date]         Due date, e.g. "29-10-2024".
     * @param {string}     [requestObject.message]          Message for the users obliged to retake the Learning Path.
     * @param {Function}   callback                         Callback function to handle the response.
     * @param {string}     callback.error                   Error message if any.
     * @param {Object}     callback.body                    Response body containing the result of the operation.
     */

    obligeToRetakeCurriculum: function (curriculumId, requestObject, callback) {
      schoox._put(
        `curriculums/${curriculumId}/obligeToRetake`,
        {},
        requestObject,
        function (error, body) {
          callback(error, body);
        }
      );
    },
    //#endregion
  };
};
