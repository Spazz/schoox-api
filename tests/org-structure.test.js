// Phase 3: units.js, aboves.js, jobs.js, types.js, and the deprecated aliases left in users.js.
// Each row calls one method and checks the HTTP method, path, query parameters and body sent.

const test = require('node:test');
const assert = require('node:assert');
const { makeClient, call, check, restore } = require('./helpers');

test.afterEach(restore);

const unit = { name: 'Austin', above_ids: [109], external_id: 'AUSTIN.TX' };
const above = { name: 'Great Food', type_id: 1630, parent_id: 300 };
const job = {
	name: 'API Developer',
	report_id: 4945,
	description: 'Builds APIs',
};

const cases = [
	// units.js
	[
		'units.getUnitDetails',
		(api, cb) =>
			api.units.getUnitDetails('AUSTIN.TX', { external_id: true }, cb),
		'get',
		'units/AUSTIN.TX',
		{ external_id: true },
	],
	[
		'units.listUnits',
		(api, cb) =>
			api.units.listUnits({ search: 'Aus', above_id: 109, limit: 50 }, cb),
		'get',
		'units',
		{ search: 'Aus', above_id: 109, limit: 50 },
	],
	[
		'units.createUnit',
		(api, cb) => api.units.createUnit(unit, cb),
		'post',
		'units',
		{},
		unit,
	],
	[
		'units.createBulkUnits',
		(api, cb) => api.units.createBulkUnits([unit], cb),
		'post',
		'units/bulk',
		{},
		[unit],
	],
	[
		'units.editUnit',
		(api, cb) =>
			api.units.editUnit(
				'Austin',
				{ title: true },
				{ name: 'Austin, TX', above_ids: [110] },
				cb,
			),
		'put',
		'units/Austin',
		{ title: true },
		{ name: 'Austin, TX', above_ids: [110] },
	],
	[
		'units.deleteUnit',
		(api, cb) => api.units.deleteUnit(5, { external_id: true }, cb),
		'delete',
		'units/5',
		{ external_id: true },
	],
	[
		'units.archiveUnit',
		(api, cb) => api.units.archiveUnit(5, {}, cb),
		'put',
		'units/5/archive',
		{},
	],
	[
		'units.unarchiveUnit',
		(api, cb) => api.units.unarchiveUnit('Austin', { title: true }, cb),
		'put',
		'units/Austin/unArchive',
		{ title: true },
	],
	[
		'units.deleteArchivedUnit',
		(api, cb) => api.units.deleteArchivedUnit(5, undefined, cb),
		'delete',
		'units/archived/5',
		{},
	],
	[
		'units.listArchivedUnits',
		(api, cb) =>
			api.units.listArchivedUnits({ search_above: 'Texas', start: 100 }, cb),
		'get',
		'units/archived',
		{ search_above: 'Texas', start: 100 },
	],

	// aboves.js
	[
		'aboves.getAboveUnitDetails',
		(api, cb) => api.aboves.getAboveUnitDetails(300, undefined, cb),
		'get',
		'aboves/300',
		{},
	],
	[
		'aboves.listAboveUnits',
		(api, cb) => api.aboves.listAboveUnits({ type_id: 6, search: 'US' }, cb),
		'get',
		'aboves',
		{ type_id: 6, search: 'US' },
	],
	[
		'aboves.createAboveUnit',
		(api, cb) => api.aboves.createAboveUnit(above, cb),
		'post',
		'aboves',
		{},
		above,
	],
	[
		'aboves.createBulkAboveUnits',
		(api, cb) => api.aboves.createBulkAboveUnits([above], cb),
		'post',
		'aboves/bulk',
		{},
		[above],
	],
	[
		'aboves.editAboveUnit',
		(api, cb) =>
			api.aboves.editAboveUnit(
				'GF',
				{ external_id: true },
				{ name: 'Greater Food', type_id: 1630 },
				cb,
			),
		'put',
		'aboves/GF',
		{ external_id: true },
		{ name: 'Greater Food', type_id: 1630 },
	],
	[
		'aboves.deleteAboveUnit',
		(api, cb) => api.aboves.deleteAboveUnit(300, { title: false }, cb),
		'delete',
		'aboves/300',
		{ title: false },
	],

	// jobs.js
	[
		'jobs.createJob',
		(api, cb) => api.jobs.createJob(job, cb),
		'post',
		'jobs',
		{},
		job,
	],
	[
		'jobs.createBulkJobs',
		(api, cb) => api.jobs.createBulkJobs([job, { name: 'Tester' }], cb),
		'post',
		'jobs/bulk',
		{},
		[job, { name: 'Tester' }],
	],
	[
		'jobs.editJob',
		(api, cb) =>
			api.jobs.editJob(
				'api',
				{ external_id: true },
				{ name: 'Senior API Developer' },
				cb,
			),
		'put',
		'jobs/api',
		{ external_id: true },
		{ name: 'Senior API Developer' },
	],
	[
		'jobs.editBulkJobs',
		(api, cb) =>
			api.jobs.editBulkJobs(
				{ external_id: true },
				[{ jobId: 'api', name: 'Dev' }],
				cb,
			),
		'put',
		'jobs/bulk',
		{ external_id: true },
		[{ jobId: 'api', name: 'Dev' }],
	],
	[
		'jobs.deleteJob',
		(api, cb) => api.jobs.deleteJob('Cook', { title: true }, cb),
		'delete',
		'jobs/Cook',
		{ title: true },
	],
	[
		'jobs.listJobs',
		(api, cb) => api.jobs.listJobs({ search: 'Dev', limit: 10 }, cb),
		'get',
		'jobs',
		{ search: 'Dev', limit: 10 },
	],

	// types.js
	[
		'types.createType',
		(api, cb) => api.types.createType({ name: 'Contract' }, cb),
		'post',
		'types',
		{},
		{ name: 'Contract' },
	],
	[
		'types.createBulkTypes',
		(api, cb) =>
			api.types.createBulkTypes([{ name: 'Region' }, { name: 'Contract' }], cb),
		'post',
		'types/bulk',
		{},
		[{ name: 'Region' }, { name: 'Contract' }],
	],
	[
		'types.editType',
		(api, cb) => api.types.editType(7, { name: 'Region' }, cb),
		'put',
		'types/7',
		{},
		{ name: 'Region' },
	],
	[
		'types.deleteType',
		(api, cb) => api.types.deleteType(7, cb),
		'delete',
		'types/7',
		{},
	],
	['types.listTypes', (api, cb) => api.types.listTypes(cb), 'get', 'types', {}],

	// Deprecated aliases in users.js keep their old signatures.
	[
		'users.addJob (alias)',
		(api, cb) => api.users.addJob(job, cb),
		'post',
		'jobs',
		{},
		job,
	],
	[
		'users.editJob (alias)',
		(api, cb) => api.users.editJob(3, {}, { name: 'Dev' }, cb),
		'put',
		'jobs/3',
		{},
		{ name: 'Dev' },
	],
	[
		'users.deleteJob (alias)',
		(api, cb) => api.users.deleteJob(3, {}, cb),
		'delete',
		'jobs/3',
		{},
	],
	[
		'users.listJobs (alias)',
		(api, cb) => api.users.listJobs({ limit: 5 }, cb),
		'get',
		'jobs',
		{ limit: 5 },
	],
	[
		'users.editUnit (alias)',
		(api, cb) =>
			api.users.editUnit(5, { title: true, request: { name: 'Austin' } }, cb),
		'put',
		'units/5',
		{ title: true },
		{ name: 'Austin' },
	],
	[
		'users.createBulkUnits (alias)',
		(api, cb) => api.users.createBulkUnits({ units: [unit] }, cb),
		'post',
		'units/bulk',
		{},
		[unit],
	],
	[
		'users.listUnits (alias)',
		(api, cb) => api.users.listUnits({ above_id: 1 }, cb),
		'get',
		'units',
		{ above_id: 1 },
	],
	[
		'users.deleteUnit (alias)',
		(api, cb) => api.users.deleteUnit(5, {}, cb),
		'delete',
		'units/5',
		{},
	],
	[
		'users.listAboveUnits (alias)',
		(api, cb) => api.users.listAboveUnits({ type_id: 6 }, cb),
		'get',
		'aboves',
		{ type_id: 6 },
	],
];

for (const [name, run, method, url, params, data] of cases) {
	test(name, async () => {
		const { api, sent } = makeClient();
		const { error } = await call((cb) => run(api, cb));
		assert.strictEqual(error, null);
		assert.strictEqual(sent.length, 1);
		check(sent[0], method, url, params, data);
	});
}

test('list methods do not crash when options is left out', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.units.listUnits(undefined, cb));
	await call((cb) => api.units.listArchivedUnits(undefined, cb));
	await call((cb) => api.aboves.listAboveUnits(undefined, cb));
	await call((cb) => api.jobs.listJobs(undefined, cb));
	await call((cb) => api.users.editUnit(5, undefined, cb));
	assert.strictEqual(sent.length, 5);
});
