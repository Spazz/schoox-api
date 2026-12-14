// Methods that existed before the review and needed no fix, plus every events method for both types.
// Together with the other test files, every documented endpoint is called at least once.

const test = require('node:test');
const assert = require('node:assert');
const { makeClient, call, check, restore } = require('./helpers');

test.afterEach(restore);

const user = {
	firstname: 'Jane',
	lastname: 'Doe',
	roles: ['employee'],
	password: 'Secret123',
	email: 'jane@example.com',
};

const cases = [
	// users.js
	[
		'users.getuserBadges',
		(api, cb) => api.users.getuserBadges(1, {}, cb),
		'get',
		'users/1/badges',
		{},
	],
	[
		'users.createandAddUser',
		(api, cb) => api.users.createandAddUser(user, cb),
		'post',
		'users',
		{},
		user,
	],
	[
		'users.editUser',
		(api, cb) =>
			api.users.editUser(1, { external_id: false }, { firstname: 'Janet' }, cb),
		'put',
		'users/1',
		{ external_id: false },
		{ firstname: 'Janet' },
	],
	[
		'users.removeUser',
		(api, cb) => api.users.removeUser('E1', { external_id: true }, cb),
		'delete',
		'users/E1',
		{ external_id: true },
	],
	[
		'users.updateUsersRoles',
		(api, cb) => api.users.updateUsersRoles(1, { roles: ['admin'] }, cb),
		'put',
		'users/1/roles',
		{},
		['admin'],
	],
	[
		'users.addUnitsToUser',
		(api, cb) => api.users.addUnitsToUser(1, { units: [2277, 5426] }, cb),
		'put',
		'users/1/units',
		{},
		[2277, 5426],
	],

	// badges, content, groups, usage
	[
		'badges.listBadges',
		(api, cb) => api.badges.listBadges({ badge_type: 'academy' }, cb),
		'get',
		'badges',
		{ badge_type: 'academy' },
	],
	[
		'content.listContent',
		(api, cb) => api.content.listContent({ order_by: 'title', type_id: 2 }, cb),
		'get',
		'content',
		{ order_by: 'title', type_id: 2 },
	],
	[
		'content.listCategories',
		(api, cb) => api.content.listCategories({ search: 'HR' }, cb),
		'get',
		'content/categories',
		{ search: 'HR' },
	],
	[
		'content.listVenues',
		(api, cb) => api.content.listVenues({ limit: 20 }, cb),
		'get',
		'content/venues',
		{ limit: 20 },
	],
	[
		'content.listTimezones',
		(api, cb) => api.content.listTimezones(cb),
		'get',
		'content/timezones',
		{},
	],
	[
		'groups.listGroups',
		(api, cb) => api.groups.listGroups({ start: 20 }, cb),
		'get',
		'groups',
		{ start: 20 },
	],
	['usage.getUsage', (api, cb) => api.usage.getUsage(cb), 'get', 'usage', {}],

	// courses.js
	[
		'courses.getUserCourseCategories',
		(api, cb) =>
			api.courses.getUserCourseCategories({ userId: 1, role: 'student' }, cb),
		'get',
		'courses/categories',
		{ userId: 1, role: 'student' },
	],
	[
		'courses.getCourseDetails',
		(api, cb) => api.courses.getCourseDetails(6, { userId: 1 }, cb),
		'get',
		'courses/6',
		{ userId: 1 },
	],
	[
		'courses.getCourseLectures',
		(api, cb) => api.courses.getCourseLectures(6, {}, cb),
		'get',
		'courses/6/lectures',
		{},
	],
	[
		'courses.getCourseExams',
		(api, cb) => api.courses.getCourseExams(6, { userId: 1 }, cb),
		'get',
		'courses/6/exams',
		{ userId: 1 },
	],
	[
		'courses.getCourseCoupons',
		(api, cb) => api.courses.getCourseCoupons(6, cb),
		'get',
		'courses/6/coupons',
		{},
	],
	[
		'courses.getCourseCouponEnrolledUsers',
		(api, cb) => api.courses.getCourseCouponEnrolledUsers(6, 12, cb),
		'get',
		'courses/6/coupons/12',
		{},
	],
	[
		'courses.getCourseInvitations',
		(api, cb) => api.courses.getCourseInvitations(6, cb),
		'get',
		'courses/6/invitations',
		{},
	],
	[
		'courses.getCourseSkills',
		(api, cb) => api.courses.getCourseSkills(6, cb),
		'get',
		'courses/6/skills',
		{},
	],

	// dashboard.js
	[
		'dashboard.getUserCourses',
		(api, cb) => api.dashboard.getUserCourses(1, { dropped_out: true }, cb),
		'get',
		'dashboard/users/1/courses',
		{ dropped_out: true },
	],
	[
		'dashboard.getUserExams',
		(api, cb) => api.dashboard.getUserExams(1, {}, cb),
		'get',
		'dashboard/users/1/exams',
		{},
	],
	[
		'dashboard.getUserOJTS',
		(api, cb) => api.dashboard.getUserOJTS(1, { start: 100 }, cb),
		'get',
		'dashboard/users/1/ojts',
		{ start: 100 },
	],
	[
		'dashboard.getUserSummary',
		(api, cb) => api.dashboard.getUserSummary(1, {}, cb),
		'get',
		'dashboard/users/1/summary',
		{},
	],
	[
		'dashboard.getUserManagerDashboard',
		(api, cb) => api.dashboard.getUserManagerDashboard(1, {}, cb),
		'get',
		'dashboard/users/1/manager',
		{},
	],
	[
		'dashboard.getUsersDetailedCourseProgress',
		(api, cb) => api.dashboard.getUsersDetailedCourseProgress(6, 1, {}, cb),
		'get',
		'dashboard/courses/6/users/1',
		{ external_id: 'false' },
	],
	[
		'dashboard.getEnrolledUsersInCurriculum',
		(api, cb) =>
			api.dashboard.getEnrolledUsersInCurriculum(8, { limit: 10 }, cb),
		'get',
		'dashboard/curriculums/8',
		{ role: 'employee', limit: 10 },
	],
	[
		'dashboard.getUsersCurriculumProgress',
		(api, cb) =>
			api.dashboard.getUsersCurriculumProgress(8, 1, { dropped_out: true }, cb),
		'get',
		'dashboard/curriculums/8/users/1',
		{ external_id: false, dropped_out: true },
	],
	[
		'dashboard.getListofExams',
		(api, cb) => api.dashboard.getListofExams({}, cb),
		'get',
		'dashboard/exams',
		{ role: 'employee' },
	],

	// exams.js
	[
		'exams.getExamPerformanceForUser',
		(api, cb) => api.exams.getExamPerformanceForUser(4, 1, cb),
		'get',
		'exams/4/students/1',
		{},
	],
];

// Every events method, once for each event type.
const body = { users: [1] };
for (const type of ['ilt', 'vc']) {
	cases.push(
		[
			`events.listEvents (${type})`,
			(api, cb) => api.events.listEvents(type, {}, cb),
			'get',
			`events/${type}`,
			{},
		],
		[
			`events.getEventDetails (${type})`,
			(api, cb) => api.events.getEventDetails(type, 5, cb),
			'get',
			`events/${type}/5`,
			{},
		],
		[
			`events.listEventOffers (${type})`,
			(api, cb) => api.events.listEventOffers(type, 5, {}, cb),
			'get',
			`events/${type}/5/offers`,
			{},
		],
		[
			`events.listEventUsers (${type})`,
			(api, cb) =>
				api.events.listEventUsers(type, 5, { onlyCompleted: true }, cb),
			'get',
			`events/${type}/5/users`,
			{ onlyCompleted: true },
		],
		[
			`events.listEventAttendance (${type})`,
			(api, cb) => api.events.listEventAttendance(type, 5, {}, cb),
			'get',
			`events/${type}/5/usersAttendanceData`,
			{},
		],
		[
			`events.createEvent (${type})`,
			(api, cb) => api.events.createEvent(type, { title: 'T' }, cb),
			'post',
			`events/${type}`,
			{},
			{ title: 'T' },
		],
		[
			`events.editEvent (${type})`,
			(api, cb) => api.events.editEvent(type, 5, { title: 'T' }, cb),
			'put',
			`events/${type}/5`,
			{},
			{ title: 'T' },
		],
		[
			`events.deleteEvent (${type})`,
			(api, cb) => api.events.deleteEvent(type, 5, cb),
			'delete',
			`events/${type}/5`,
			{},
		],
		[
			`events.convertEventToBundle (${type})`,
			(api, cb) =>
				api.events.convertEventToBundle(type, 5, { canMulti: 'yes' }, cb),
			'put',
			`events/${type}/5/convertToBundle`,
			{},
			{ canMulti: 'yes' },
		],
		[
			`events.addEventOffers (${type})`,
			(api, cb) => api.events.addEventOffers(type, 5, { customOffers: [] }, cb),
			'put',
			`events/${type}/5/addOffers`,
			{},
			{ customOffers: [] },
		],
		[
			`events.selfRegisterUsers (${type})`,
			(api, cb) => api.events.selfRegisterUsers(type, 5, {}, body, cb),
			'put',
			`events/${type}/5/selfRegister`,
			{},
			body,
		],
		[
			`events.cancelEventRegistration (${type})`,
			(api, cb) => api.events.cancelEventRegistration(type, 5, {}, body, cb),
			'put',
			`events/${type}/5/cancelRegistration`,
			{},
			body,
		],
		[
			`events.markEventAttendance (${type})`,
			(api, cb) => api.events.markEventAttendance(type, 5, body, cb),
			'put',
			`events/${type}/5/markAttendance`,
			{},
			body,
		],
	);
}

for (const [name, run, method, url, params, data] of cases) {
	test(name, async () => {
		const { api, sent } = makeClient();
		const { error } = await call((cb) => run(api, cb));
		assert.strictEqual(error, null);
		assert.strictEqual(sent.length, 1);
		check(sent[0], method, url, params, data);
	});
}
