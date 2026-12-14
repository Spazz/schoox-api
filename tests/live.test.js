// Optional smoke test against the real Schoox API. Read-only: it only sends GET requests.
// Skipped unless SCHOOX_ACAD_ID and SCHOOX_API_KEY are set. Not part of `npm test`.
//
// PowerShell:
//   $env:SCHOOX_ACAD_ID = "your academy id"
//   $env:SCHOOX_API_KEY = "your api key"
//   npm run test:live

const test = require('node:test');
const assert = require('node:assert');
const Schoox = require('../api/schoox');

const acadId = process.env.SCHOOX_ACAD_ID;
const apiKey = process.env.SCHOOX_API_KEY;
const skip =
	!acadId || !apiKey ? 'set SCHOOX_ACAD_ID and SCHOOX_API_KEY to run' : false;

function call(fn) {
	return new Promise(function (resolve) {
		fn(function (error, body) {
			resolve({ error, body });
		});
	});
}

const api = skip ? null : new Schoox(acadId, apiKey, process.env.SCHOOX_ENV);

test(
	'usage.getUsage (also checks the X-API-KEY header is accepted)',
	{ skip },
	async () => {
		const { error, body } = await call((cb) => api.usage.getUsage(cb));
		assert.ifError(error);
		assert.ok('availableCalls' in body, 'response has availableCalls');
	},
);

const reads = [
	['users.getUsers', (cb) => api.users.getUsers({ limit: 1 }, cb)],
	['units.listUnits', (cb) => api.units.listUnits({ limit: 1 }, cb)],
	[
		'aboves.listAboveUnits',
		(cb) => api.aboves.listAboveUnits({ limit: 1 }, cb),
	],
	['jobs.listJobs', (cb) => api.jobs.listJobs({ limit: 1 }, cb)],
	['types.listTypes', (cb) => api.types.listTypes(cb)],
	['courses.getCourses', (cb) => api.courses.getCourses({ limit: 1 }, cb)],
	[
		'curriculums.listCurriculums',
		(cb) => api.curriculums.listCurriculums({ limit: 1 }, cb),
	],
	[
		'exams.getAcademyExams',
		(cb) => api.exams.getAcademyExams({ limit: 1 }, cb),
	],
	[
		'events.listEvents ilt',
		(cb) => api.events.listEvents('ilt', { limit: 1 }, cb),
	],
	[
		'events.listEvents vc',
		(cb) => api.events.listEvents('vc', { limit: 1 }, cb),
	],
	['skills.listSkills', (cb) => api.skills.listSkills({ limit: 1 }, cb)],
	['badges.listBadges', (cb) => api.badges.listBadges({}, cb)],
	['groups.listGroups', (cb) => api.groups.listGroups({ limit: 1 }, cb)],
	['content.listTimezones', (cb) => api.content.listTimezones(cb)],
	[
		'dashboard.getUsers',
		(cb) => api.dashboard.getUsers('employee', { limit: 1 }, cb),
	],
];

for (const [name, run] of reads) {
	test(name, { skip }, async () => {
		const { error } = await call(run);
		assert.ifError(error);
	});
}
