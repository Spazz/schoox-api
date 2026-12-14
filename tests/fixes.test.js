// One test per fix from Phase 2 of docs/API_REVIEW_AND_PLAN.md.
// Each checks the HTTP method, path, query parameters and body that get sent.

const test = require('node:test');
const assert = require('node:assert');
const { makeClient, call, defined, restore } = require('./helpers');

test.afterEach(restore);

function check(config, method, url, params, data) {
	assert.strictEqual(config.method, method);
	assert.strictEqual(config.url, url);
	assert.deepStrictEqual(defined(config.params), { ...params, acadId: '123' });
	if (data === undefined) {
		assert.strictEqual(config.data, undefined);
	} else {
		// Compare the body as it goes over the wire (JSON drops undefined keys).
		assert.deepStrictEqual(JSON.parse(JSON.stringify(config.data)), data);
	}
}

test('B1 badges.awardBadge sends { user_ids } and calls back', async () => {
	const { api, sent } = makeClient();
	const { error } = await call((cb) => api.badges.awardBadge(9, [1, 2], cb));
	assert.strictEqual(error, null);
	check(sent[0], 'put', 'badges/9/award', {}, { user_ids: [1, 2] });
});

test('B2 groups.addUserstoGroup sends { user_ids } and calls back', async () => {
	const { api, sent } = makeClient();
	const { error } = await call((cb) => api.groups.addUserstoGroup(4, [5], cb));
	assert.strictEqual(error, null);
	check(sent[0], 'put', 'groups/4/associate', {}, { user_ids: [5] });
});

test('B3 curriculums.listCurriculums and getUserCurriculums use the right paths', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.curriculums.listCurriculums({ userId: 3, status: 'active' }, cb));
	check(sent[0], 'get', 'curriculums', { userId: 3, status: 'active' });

	await call((cb) => api.curriculums.getUserCurriculums(3, { limit: 5 }, cb));
	check(sent[1], 'get', 'curriculums/user/3', { limit: 5 });

	// Older (options, callback) form no longer throws and lists curriculums.
	await call((cb) => api.curriculums.getUserCurriculums({ userId: 3 }, cb));
	check(sent[2], 'get', 'curriculums', { userId: 3 });
});

test('B4 curriculums.getCurriculumDetails uses curriculums/{id}', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.curriculums.getCurriculumDetails(5, undefined, cb));
	check(sent[0], 'get', 'curriculums/5', {});
});

test('B5 curriculums.completeCurriculumByAdmin wraps users in an object', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.curriculums.completeCurriculumByAdmin(8, [1, 2], { externalIds: false }, cb));
	check(sent[0], 'put', 'curriculums/8/completeByAdmin', { externalIds: false }, { users: [1, 2] });

	const body = { users: [3], certificatePdfBase64: 'JVBE' };
	await call((cb) => api.curriculums.completeCurriculumByAdmin(8, body, { externalIds: true }, cb));
	check(sent[1], 'put', 'curriculums/8/completeByAdmin', { externalIds: true }, body);
});

test('B6 courses.completeCourseByAdmin sends users and courseExternalId', async () => {
	const { api, sent } = makeClient();
	await call((cb) =>
		api.courses.completeCourseByAdmin(
			6,
			{ externalIds: false, completedAt: '24-01-31', courseExternalId: true },
			{ users: [1], certificatePdfBase64: 'JVBE' },
			cb
		)
	);
	check(
		sent[0],
		'put',
		'courses/6/completeByAdmin',
		{ externalIds: false, completedAt: '24-01-31', courseExternalId: true },
		{ users: [1], certificatePdfBase64: 'JVBE' }
	);
});

test('B7 courses.issueCustomCertificate sends users, in both call forms', async () => {
	const { api, sent } = makeClient();
	const body = { users: [1, 2], certificatePdfBase64: 'JVBE' };

	await call((cb) => api.courses.issueCustomCertificate(6, body, cb));
	check(sent[0], 'put', 'courses/6/issueCustomCertificate', {}, body);

	await call((cb) => api.courses.issueCustomCertificate('EXT-6', { courseExternalId: true }, body, cb));
	check(sent[1], 'put', 'courses/EXT-6/issueCustomCertificate', { courseExternalId: true }, body);
});

test('B8 users.updateUsersJobs works (duplicate removed)', async () => {
	const { api, sent } = makeClient();
	const jobs = [{ unit: 2002, jobs: [7160] }];
	const { error } = await call((cb) => api.users.updateUsersJobs(1, { external_id: true, jobs }, cb));
	assert.strictEqual(error, null);
	check(sent[0], 'put', 'users/1/jobs', { external_id: true }, jobs);
});

test('B9 users.createBulkUnits posts the units array', async () => {
	const { api, sent } = makeClient();
	const units = [{ name: 'Austin', above_ids: [109] }];
	const { error } = await call((cb) => api.users.createBulkUnits({ units }, cb));
	assert.strictEqual(error, null);
	check(sent[0], 'post', 'units/bulk', {}, units);
});

test('B10 users.deleteUnit sends title and external_id', async () => {
	const { api, sent } = makeClient();
	const { error } = await call((cb) => api.users.deleteUnit('Austin', { title: true }, cb));
	assert.strictEqual(error, null);
	check(sent[0], 'delete', 'units/Austin', { title: true });
});

test('B11 users.reactivateUser uses PUT /users/{id}/reactivate', async () => {
	const { api, sent } = makeClient('');
	await call((cb) => api.users.reactivateUser('E-1', { external_id: true }, cb));
	check(sent[0], 'put', 'users/E-1/reactivate', { external_id: true });
});

test('B12 dashboard.getUsersEnrolledinCourse sends the real jobId', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.dashboard.getUsersEnrolledinCourse(1, { unitId: 10, jobId: 99 }, cb));
	check(sent[0], 'get', 'dashboard/courses/1', { role: 'employee', unitId: 10, jobId: 99 });
});

test('B13 dashboard.getListofCurriculums calls dashboard/curriculums', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.dashboard.getListofCurriculums({}, cb));
	check(sent[0], 'get', 'dashboard/curriculums', { role: 'employee' });
});

test('B14 dashboard.getCourses takes search/start/limit, and still accepts the old role form', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.dashboard.getCourses({ search: 'safety', limit: 10 }, cb));
	check(sent[0], 'get', 'dashboard/courses', { search: 'safety', limit: 10 });

	await call((cb) => api.dashboard.getCourses('employee', cb));
	check(sent[1], 'get', 'dashboard/courses', {});

	await call((cb) => api.dashboard.getCourses(cb));
	check(sent[2], 'get', 'dashboard/courses', {});
});

test('dashboard.getUsers accepts role as an argument or in options', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.dashboard.getUsers('customer', { limit: 5, includeResources: ['customFields', 'orgStructure'] }, cb));
	check(sent[0], 'get', 'dashboard/users', { role: 'customer', limit: 5, includeResources: 'customFields,orgStructure' });

	await call((cb) => api.dashboard.getUsers({ role: 'member' }, cb));
	check(sent[1], 'get', 'dashboard/users', { role: 'member' });

	await call((cb) => api.dashboard.getUsers(undefined, {}, cb));
	check(sent[2], 'get', 'dashboard/users', { role: 'employee' });
});

test('dashboard.getUserCuriculums still works as an alias', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.dashboard.getUserCuriculums(2, {}, cb));
	await call((cb) => api.dashboard.getUserCurriculums(2, {}, cb));
	assert.strictEqual(sent[0].url, 'dashboard/users/2/curriculums');
	assert.strictEqual(sent[1].url, 'dashboard/users/2/curriculums');
});

test('methods no longer crash when options is left out', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.exams.getAcademyExams(undefined, cb));
	await call((cb) => api.exams.getEnrolledUsersInExam(1, undefined, cb));
	await call((cb) => api.courses.getCourses(undefined, cb));
	await call((cb) => api.users.getUsers(undefined, cb));
	await call((cb) => api.dashboard.getEnrolledUsersInExam(1, undefined, cb));
	assert.strictEqual(sent.length, 5);
});

test('credentials are not copied from options into the query string', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.courses.getUserCourses(1, { acadId: 'x', apikey: 'leak' }, cb));
	await call((cb) => api.curriculums.getCurriculumStudents(1, { apikey: 'leak' }, cb));
	for (const config of sent) {
		assert.strictEqual(config.params.apikey, undefined);
		assert.strictEqual(config.params.acadId, '123');
	}
});

test('onlyCompleted is only sent when true', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.courses.getCourseEnrolledUsers(1, { onlyCompleted: false }, cb));
	await call((cb) => api.curriculums.getCurriculumStudents(1, { onlyCompleted: false }, cb));
	await call((cb) => api.courses.getCourseEnrolledUsers(1, { onlyCompleted: true, completionStartDate: '2024-01-01' }, cb));
	assert.strictEqual(sent[0].params.onlyCompleted, undefined);
	assert.strictEqual(sent[1].params.onlyCompleted, undefined);
	assert.strictEqual(sent[2].params.onlyCompleted, true);
	assert.strictEqual(sent[2].params.completionStartDate, '2024-01-01');
});

test('getCurriculumStudents turns "No students found" into an empty array', async () => {
	const { api } = makeClient('No students found');
	const { error, body } = await call((cb) => api.curriculums.getCurriculumStudents(1, {}, cb));
	assert.strictEqual(error, null);
	assert.deepStrictEqual(body, []);
});

test('courses.getCourses sends skills as a JSON array and ids comma-separated', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.courses.getCourses({ skills: [1, 2], ids: [5, 6], courseExternalId: true }, cb));
	check(sent[0], 'get', 'courses', { skills: '[1,2]', ids: '5,6', courseExternalId: true });
});

test('users.getUserDetails sends is_email', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.users.getUserDetails('a@b.com', { is_email: true }, cb));
	check(sent[0], 'get', 'users/a@b.com', { external_id: 'false', is_email: true });
});

test('users.addJob posts the description', async () => {
	const { api, sent } = makeClient();
	await call((cb) => api.users.addJob({ name: 'Cook', description: 'Line cook' }, cb));
	check(sent[0], 'post', 'jobs', {}, { name: 'Cook', description: 'Line cook' });
});

test('users.addAboveUnitstoUser calls back with (error, body)', async () => {
	const { api, sent } = makeClient({ done: true });
	const { error, body } = await call((cb) => api.users.addAboveUnitstoUser(1, [11, 12], { title: true }, cb));
	assert.strictEqual(error, null);
	assert.deepStrictEqual(body, { done: true });
	check(sent[0], 'put', 'users/1/aboves', { title: true }, [11, 12]);
});
