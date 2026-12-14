module.exports = function (schoox) {
	return {
		//#region POST /jobs
		/**
		 * Creates a new job. You can also use external_id.
		 *
		 * @param {Object}      jobDetails                  Details of the job to be created.
		 * @param {string}      jobDetails.name             Required, name of the job.
		 * @param {number}      [jobDetails.report_id]      Report ID of the job.
		 * @param {string}      [jobDetails.external_id]    External ID of the job.
		 * @param {string}      [jobDetails.description]    Description of the job.
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body containing the details of the created job.
		 */
		createJob: function (jobDetails, callback) {
			jobDetails = jobDetails || {};

			const req = {
				name: jobDetails.name,
				report_id: jobDetails.report_id,
				external_id: jobDetails.external_id,
				description: jobDetails.description,
			};

			schoox._post('jobs', {}, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /jobs/bulk
		/**
		 * Creates multiple academy jobs via a single request.
		 *
		 * @param {Array}       jobs                    Array of jobs, e.g. [{ name: "API Developer", report_id: 4945, external_id: "api", description: "..." }, ...]
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the created jobs.
		 */
		createBulkJobs: function (jobs, callback) {
			schoox._post('jobs/bulk', {}, jobs, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /jobs/:jobid
		/**
		 * Changes the name, report ID and/or description of a job.
		 *
		 * @param {string}      jobId                       The ID of the job, its external ID, or its title.
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.external_id]       Sets whether the jobId given is the external ID of the Job. By default, the value is "false".
		 * @param {boolean}     [options.title]             Sets whether the jobId given is the current title of the Job. By default, the value is "false".
		 * @param {Object}      requestObj                  Request object schema.
		 * @param {string}      requestObj.name             New name for the job.
		 * @param {number}      [requestObj.report_id]      New report ID for the job.
		 * @param {string}      [requestObj.external_id]    External ID for the job.
		 * @param {string}      [requestObj.description]    New description for the job.
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body. Empty on success (204).
		 */
		editJob: function (jobId, options, requestObj, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
				title: options.title,
			};

			schoox._put(`jobs/${jobId}`, req, requestObj, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /jobs/bulk
		/**
		 * Edits multiple academy jobs (maximum of 200) via a single request. You can change the name and/or description of each job.
		 *
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.external_id]       Sets whether the jobId values in the request are external IDs. By default, the value is "false".
		 * @param {Array}       jobs                        Array of jobs, e.g. [{ jobId: 876786, name: "API Evangelist", description: "..." }, ...]
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body containing the result of the operation.
		 */
		editBulkJobs: function (options, jobs, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._put('jobs/bulk', req, jobs, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region DELETE /jobs/:jobid
		/**
		 * Deletes a specified job. It also removes the job from all assigned users.
		 *
		 * @param {string}      jobId                   The ID of the job, its external ID, or its title.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.external_id]   Sets whether the jobId given is the external ID of the Job.
		 * @param {boolean}     [options.title]         Sets whether the jobId given is the current title of the Job.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body. Empty on success (204).
		 */
		deleteJob: function (jobId, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
				title: options.title,
			};

			schoox._delete(`jobs/${jobId}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /jobs
		/**
		 * Returns a list with all jobs of your Academy.
		 *
		 * @param {Object}      [options]               Optional parameters.
		 * @param {string}      [options.search]        Search by Job title.
		 * @param {number}      [options.start]         Starting position.
		 * @param {number}      [options.limit]         Max items returned per request. Default is 100.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Array}       callback.body           Response body containing the list of jobs.
		 */
		listJobs: function (options, callback) {
			options = options || {};

			const req = {
				search: options.search,
				start: options.start,
				limit: options.limit,
			};

			schoox._get('jobs', req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion
	};
};
