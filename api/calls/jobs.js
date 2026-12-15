// Endpoint table for the jobs module. See api/endpoint.js for the row format.

module.exports = {
	//#region POST /jobs
	/** Creates a new job. You can also use external_id. */
	createJob: {
		post: 'jobs',
		args: ['jobDetails'],
		body: (a) => {
			const job = a.jobDetails || {};
			return {
				name: job.name,
				report_id: job.report_id,
				external_id: job.external_id,
				description: job.description,
			};
		},
	},
	//#endregion

	//#region POST /jobs/bulk
	/** Creates multiple academy jobs via a single request. */
	createBulkJobs: {
		post: 'jobs/bulk',
		args: ['jobs'],
		body: 'jobs',
	},
	//#endregion

	//#region PUT /jobs/:jobid
	/** Changes the name, report ID and/or description of a job. */
	editJob: {
		put: 'jobs/:jobId',
		args: ['jobId', 'options', 'requestObj'],
		query: ['external_id', 'title'],
		body: 'requestObj',
	},
	//#endregion

	//#region PUT /jobs/bulk
	/** Edits multiple academy jobs (maximum of 200) via a single request. You can change the name and/or description of each job. */
	editBulkJobs: {
		put: 'jobs/bulk',
		args: ['options', 'jobs'],
		query: ['external_id'],
		body: 'jobs',
	},
	//#endregion

	//#region DELETE /jobs/:jobid
	/** Deletes a specified job. It also removes the job from all assigned users. */
	deleteJob: {
		delete: 'jobs/:jobId',
		args: ['jobId', 'options'],
		query: ['external_id', 'title'],
	},
	//#endregion

	//#region GET /jobs
	/** Returns a list with all jobs of your Academy. */
	listJobs: {
		get: 'jobs',
		args: ['options'],
		query: ['search', 'start', 'limit'],
	},
	//#endregion
};
