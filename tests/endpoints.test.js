// Phases 4 to 6: remaining users, courses and curriculums endpoints, events.js and skills.js.
// Each row calls one method and checks the HTTP method, path, query parameters and body sent.

const test = require('node:test');
const assert = require('node:assert');
const { makeClient, call, check, restore } = require('./helpers');

test.afterEach(restore);

const newUser = {
	firstname: 'Jane',
	lastname: 'Doe',
	roles: ['employee'],
	email: 'jane@example.com',
};
const lectures = {
	course_id: 25,
	lectures: [{ id: 40, progress: 100, total_time: 120 }],
};
const retake = {
	users: [1, 2],
	due_date: '29-10-2024',
	message: 'Please retake',
};
const iltEvent = {
	title: 'Safety',
	description: 'Yearly',
	timezoneId: 10,
	registrationDeadline: 2,
	based: 2,
	days: [{ date: '12/19/2026' }],
};
const offers = { customOffers: [{ date: '04/14/2027' }] };

const cases = [
	// users.js
	[
		'users.createBulkUsers',
		(api, cb) => api.users.createBulkUsers([newUser], cb),
		'post',
		'users/bulk',
		{},
		[newUser],
	],
	[
		'users.inviteUser',
		(api, cb) => api.users.inviteUser(newUser, cb),
		'post',
		'users/invite',
		{},
		newUser,
	],
	[
		'users.inviteBulkUsers',
		(api, cb) => api.users.inviteBulkUsers([newUser], cb),
		'post',
		'users/bulk/invite',
		{},
		[newUser],
	],
	[
		'users.removeUnitFromUser',
		(api, cb) => api.users.removeUnitFromUser(1, 'Austin', { title: true }, cb),
		'delete',
		'users/1/units/Austin',
		{ title: true },
	],
	[
		'users.removeAboveUnitFromUser',
		(api, cb) =>
			api.users.removeAboveUnitFromUser('E1', 18, { external_id: true }, cb),
		'delete',
		'users/E1/aboves/18',
		{ external_id: true },
	],
	[
		'users.assignCourses',
		(api, cb) =>
			api.users.assignCourses(1, {}, { courses: [1, 2], dueDays: 2 }, cb),
		'put',
		'users/1/courses',
		{},
		{ courses: [1, 2], dueDays: 2 },
	],
	[
		'users.unassignCourses',
		(api, cb) =>
			api.users.unassignCourses(
				'E1',
				{ external_id: true },
				{ courses: [1] },
				cb,
			),
		'put',
		'users/E1/coursesUnassign',
		{ external_id: true },
		{ courses: [1] },
	],
	[
		'users.assignCurricula',
		(api, cb) =>
			api.users.assignCurricula(
				1,
				undefined,
				{ curricula: [3], message: 'Hi' },
				cb,
			),
		'put',
		'users/1/curricula',
		{},
		{ curricula: [3], message: 'Hi' },
	],
	[
		'users.unassignCurricula',
		(api, cb) => api.users.unassignCurricula(1, {}, { curricula: [3] }, cb),
		'put',
		'users/1/curriculaUnassign',
		{},
		{ curricula: [3] },
	],
	[
		'users.editLectureProgress',
		(api, cb) => api.users.editLectureProgress(1, {}, lectures, cb),
		'put',
		'users/1/lectures',
		{},
		lectures,
	],

	// courses.js
	[
		'courses.obligeToRetakeCourse',
		(api, cb) => api.courses.obligeToRetakeCourse(6, retake, cb),
		'put',
		'courses/6/obligeToRetake',
		{},
		retake,
	],
	[
		'courses.selfEnrollUsers',
		(api, cb) =>
			api.courses.selfEnrollUsers(
				'C-6',
				{ courseExternalId: true },
				{ users: [1] },
				cb,
			),
		'put',
		'courses/C-6/selfEnroll',
		{ courseExternalId: true },
		{ users: [1] },
	],
	[
		'courses.selfUnenrollUsers',
		(api, cb) =>
			api.courses.selfUnenrollUsers(
				6,
				{ externalIds: true },
				{ users: ['E1'] },
				cb,
			),
		'put',
		'courses/6/selfUnenroll',
		{ externalIds: true },
		{ users: ['E1'] },
	],

	// curriculums.js
	[
		'curriculums.listCurriculumCourses',
		(api, cb) =>
			api.curriculums.listCurriculumCourses(
				{ curriculumId: 8, limit: 1000 },
				cb,
			),
		'get',
		'curriculums/courses',
		{ curriculumId: 8, limit: 1000 },
	],
	[
		'curriculums.obligeToRetakeCurriculum',
		(api, cb) => api.curriculums.obligeToRetakeCurriculum(8, retake, cb),
		'put',
		'curriculums/8/obligeToRetake',
		{},
		retake,
	],

	// events.js (type is case-insensitive)
	[
		'events.listEvents',
		(api, cb) =>
			api.events.listEvents(
				'ilt',
				{
					dateStart: '2026-01-01',
					limit: 100,
					periodType: 'time_start',
					from: '2026-10-01',
				},
				cb,
			),
		'get',
		'events/ilt',
		{
			dateStart: '2026-01-01',
			limit: 100,
			periodType: 'time_start',
			from: '2026-10-01',
		},
	],
	[
		'events.getEventDetails',
		(api, cb) => api.events.getEventDetails('VC', 55, cb),
		'get',
		'events/vc/55',
		{},
	],
	[
		'events.listEventOffers',
		(api, cb) => api.events.listEventOffers('ilt', 55, { search: 'May' }, cb),
		'get',
		'events/ilt/55/offers',
		{ search: 'May' },
	],
	[
		'events.listEventUsers',
		(api, cb) =>
			api.events.listEventUsers(
				'vc',
				55,
				{ onlyCompleted: false, limit: 50 },
				cb,
			),
		'get',
		'events/vc/55/users',
		{ limit: 50 },
	],
	[
		'events.listEventAttendance',
		(api, cb) => api.events.listEventAttendance('ilt', 55, undefined, cb),
		'get',
		'events/ilt/55/usersAttendanceData',
		{},
	],
	[
		'events.createEvent',
		(api, cb) => api.events.createEvent('ilt', iltEvent, cb),
		'post',
		'events/ilt',
		{},
		iltEvent,
	],
	[
		'events.editEvent',
		(api, cb) => api.events.editEvent('ilt', 55, iltEvent, cb),
		'put',
		'events/ilt/55',
		{},
		iltEvent,
	],
	[
		'events.deleteEvent',
		(api, cb) => api.events.deleteEvent('vc', 55, cb),
		'delete',
		'events/vc/55',
		{},
	],
	[
		'events.convertEventToBundle',
		(api, cb) =>
			api.events.convertEventToBundle(
				'ilt',
				55,
				{ canMulti: 'no', ...offers },
				cb,
			),
		'put',
		'events/ilt/55/convertToBundle',
		{},
		{ canMulti: 'no', ...offers },
	],
	[
		'events.addEventOffers',
		(api, cb) => api.events.addEventOffers('vc', 55, offers, cb),
		'put',
		'events/vc/55/addOffers',
		{},
		offers,
	],
	[
		'events.selfRegisterUsers',
		(api, cb) =>
			api.events.selfRegisterUsers(
				'ilt',
				56,
				{ externalIds: true },
				{ users: ['E1'] },
				cb,
			),
		'put',
		'events/ilt/56/selfRegister',
		{ externalIds: true },
		{ users: ['E1'] },
	],
	[
		'events.cancelEventRegistration',
		(api, cb) =>
			api.events.cancelEventRegistration('vc', 56, {}, { users: [1] }, cb),
		'put',
		'events/vc/56/cancelRegistration',
		{},
		{ users: [1] },
	],
	[
		'events.markEventAttendance',
		(api, cb) =>
			api.events.markEventAttendance(
				'ilt',
				56,
				{ users: [{ userId: 1, status: 'attended' }] },
				cb,
			),
		'put',
		'events/ilt/56/markAttendance',
		{},
		{ users: [{ userId: 1, status: 'attended' }] },
	],

	// skills.js
	[
		'skills.listSkills',
		(api, cb) => api.skills.listSkills({ typeId: 1, search: 'weld' }, cb),
		'get',
		'skills',
		{ typeId: 1, search: 'weld' },
	],
	[
		'skills.getSkillCourses',
		(api, cb) => api.skills.getSkillCourses(3, { limit: 10 }, cb),
		'get',
		'skills/3/courses',
		{ limit: 10 },
	],
	[
		'skills.getSkillJobs',
		(api, cb) => api.skills.getSkillJobs(3, undefined, cb),
		'get',
		'skills/3/jobs',
		{},
	],
	[
		'skills.getSkillAssessmentDetails',
		(api, cb) => api.skills.getSkillAssessmentDetails(77, cb),
		'get',
		'skills/assessments/77',
		{},
	],
	[
		'skills.createSkills',
		(api, cb) =>
			api.skills.createSkills({ title: 'Welding', external_id: 'W1' }, cb),
		'post',
		'skills',
		{},
		{ title: 'Welding', external_id: 'W1' },
	],
	[
		'skills.groupSkills',
		(api, cb) =>
			api.skills.groupSkills(9, { name: 'Shop', skills: [1, 2] }, cb),
		'put',
		'skills/9/group',
		{},
		{ name: 'Shop', skills: [1, 2] },
	],
	[
		'skills.editSkillsGroup',
		(api, cb) =>
			api.skills.editSkillsGroup(9, { name: 'Shop 2', skills: [1] }, cb),
		'put',
		'skills/9/group/edit',
		{},
		{ name: 'Shop 2', skills: [1] },
	],
	[
		'skills.deleteSkillsGroup',
		(api, cb) => api.skills.deleteSkillsGroup(9, cb),
		'delete',
		'skills/9/group',
		{},
	],
	[
		'skills.editSkill',
		(api, cb) =>
			api.skills.editSkill(
				'Welding',
				{ title: true },
				{ title: 'MIG Welding' },
				cb,
			),
		'put',
		'skills/Welding',
		{ title: true },
		{ title: 'MIG Welding' },
	],
	[
		'skills.deleteSkill',
		(api, cb) => api.skills.deleteSkill(3, {}, cb),
		'delete',
		'skills/3',
		{},
	],
	[
		'skills.connectSkillToJob',
		(api, cb) =>
			api.skills.connectSkillToJob(
				3,
				'api',
				{ external_id: true },
				{ weight: 20, levelId: 1 },
				cb,
			),
		'put',
		'skills/3/job/api',
		{ external_id: true },
		{ weight: 20, levelId: 1 },
	],
	[
		'skills.connectSkillsToJob',
		(api, cb) =>
			api.skills.connectSkillsToJob(4, {}, [{ skillId: 1, weight: 20 }], cb),
		'put',
		'skills/job/4/bulk',
		{},
		[{ skillId: 1, weight: 20 }],
	],
	[
		'skills.connectSkillsToJobs',
		(api, cb) =>
			api.skills.connectSkillsToJobs(
				{},
				[{ jobId: 4, skills: [{ skillId: 1 }] }],
				cb,
			),
		'put',
		'skills/jobs/bulk',
		{},
		[{ jobId: 4, skills: [{ skillId: 1 }] }],
	],
	[
		'skills.getJobSkills',
		(api, cb) => api.skills.getJobSkills(4, cb),
		'get',
		'skills/jobs/4',
		{},
	],
	[
		'skills.connectSkillToUser',
		(api, cb) =>
			api.skills.connectSkillToUser(3, 'E1', { external_id: true }, cb),
		'post',
		'skills/3/users/E1',
		{ external_id: true },
	],
	[
		'skills.connectSkillsToUsers',
		(api, cb) =>
			api.skills.connectSkillsToUsers(
				{ external_id: true },
				[{ userId: 'E1', skills: [{ skillId: 1 }] }],
				cb,
			),
		'post',
		'skills/users/bulk',
		{ external_id: true },
		[{ userId: 'E1', skills: [{ skillId: 1 }] }],
	],
	[
		'skills.getUserSkillAssessments',
		(api, cb) => api.skills.getUserSkillAssessments(3, 1, cb),
		'get',
		'skills/3/users/1/skillAssessments',
		{},
	],
	[
		'skills.removeSkillFromUser',
		(api, cb) => api.skills.removeSkillFromUser(3, 1, undefined, cb),
		'delete',
		'skills/3/users/1',
		{},
	],
	[
		'skills.getUserSkills',
		(api, cb) => api.skills.getUserSkills(1, {}, cb),
		'get',
		'skills/users/1',
		{},
	],
	[
		'skills.connectSkillToCourse',
		(api, cb) => api.skills.connectSkillToCourse(3, 6, cb),
		'put',
		'skills/3/course/6',
		{},
	],
	[
		'skills.connectSkillGroupToJob',
		(api, cb) => api.skills.connectSkillGroupToJob(9, 4, cb),
		'put',
		'skills/9/jobGroup/4',
		{},
	],
	[
		'skills.connectSkillGroupToCourse',
		(api, cb) => api.skills.connectSkillGroupToCourse(9, 6, cb),
		'put',
		'skills/9/courseGroup/6',
		{},
	],
	[
		'skills.assessUserJobSkills',
		(api, cb) =>
			api.skills.assessUserJobSkills(
				4,
				'a@b.com',
				{ is_email: true, type_id: '1' },
				{ comment: 'Good', skillsScore: [{ id: 3, value: 10 }] },
				cb,
			),
		'put',
		'skills/4/jobSkillsAssessment/a@b.com',
		{ is_email: true, type_id: '1' },
		{ comment: 'Good', skillsScore: [{ id: 3, value: 10 }] },
	],
	[
		'skills.assessUserSkill',
		(api, cb) =>
			api.skills.assessUserSkill(3, 1, {}, { comment: 'Good', score: 20 }, cb),
		'put',
		'skills/3/skillAssessment/1',
		{},
		{ comment: 'Good', score: 20 },
	],
	[
		'skills.ungroupSkill',
		(api, cb) => api.skills.ungroupSkill(3, 9, cb),
		'delete',
		'skills/3/group/9',
		{},
	],
	[
		'skills.unlinkSkillFromCourse',
		(api, cb) => api.skills.unlinkSkillFromCourse(3, 6, cb),
		'delete',
		'skills/3/course/6',
		{},
	],
	[
		'skills.unlinkSkillFromJob',
		(api, cb) => api.skills.unlinkSkillFromJob(3, 4, cb),
		'delete',
		'skills/3/job/4',
		{},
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

test('events methods call back with an error for an unknown type, without sending a request', async () => {
	const { api, sent } = makeClient();
	let returned = false;

	const result = call((cb) => {
		api.events.listEvents('webinar', {}, cb);
		returned = true;
	});

	const { error } = await result;
	assert.ok(returned, 'callback ran after the method returned');
	assert.match(error.message, /"ilt" or "vc"/);
	assert.strictEqual(sent.length, 0);
});
