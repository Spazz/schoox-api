<h1 align="center">Welcome to schoox-api-wrapper 👋</h1>
<p>
  <a href="https://www.npmjs.com/package/schoox-api-wrapper" target="_blank">
    <img alt="Version" src="https://img.shields.io/npm/v/schoox-api-wrapper.svg">
  </a>
  <img src="https://img.shields.io/badge/node-%3E%3D%2018-blue.svg" />
  <a href="https://github.com/Spazz/schoox-api#readme" target="_blank">
    <img alt="Documentation" src="https://img.shields.io/badge/documentation-yes-brightgreen.svg" />
  </a>
  <a href="https://github.com/Spazz/schoox-api/graphs/commit-activity" target="_blank">
    <img alt="Maintenance" src="https://img.shields.io/badge/Maintained%3F-yes-green.svg" />
  </a>
  <a href="https://github.com/Spazz/schoox-api/blob/master/LICENSE" target="_blank">
    <img alt="License: MIT" src="https://img.shields.io/github/license/Spazz/schoox-api" />
  </a>
</p>

> Node.js wrapper for the [Schoox API](https://app.schoox.com/api-docs)

Covers all 151 endpoints in the Schoox API documentation (checked December 2026).

## Prerequisites

- Node.js 18 or newer
- No other dependencies

## Install

```powershell
npm install schoox-api-wrapper
```

## Quick start

```js
const Schoox = require('schoox-api-wrapper');

// The ID and key below are the public sample values from the Schoox API docs.
const api = new Schoox('226581108', '9d3419535b0c8d76f7f6f72800f62f92');

// With a Promise (inside an async function)
const usage = await api.usage.getUsage();
console.log(usage); // { availableCalls: 2000, until: '2000-01-01T01:01:01+00:00' }

// Or with a callback
api.usage.getUsage((err, data) => {
	if (err) return console.error(err.status, err.message);
	console.log(data);
});
```

### Client options

```js
new Schoox(acadId, apiKey, env, options);
```

| Argument        | Description                                                                         |
| --------------- | ----------------------------------------------------------------------------------- |
| `acadId`        | Your academy ID.                                                                    |
| `apiKey`        | Your academy API key. It is sent in the `X-API-KEY` header, never in the URL.        |
| `env`           | `"prod"` (default), `"stage"`, or a full base URL such as `"https://api.schoox.com/v1"`. |
| `options.debug` | `true` logs the method and path of every request.                                   |
| `options.fetch` | A `fetch` function to use instead of Node's built-in one, for a proxy or a timeout. See [Proxies and timeouts](#proxies-and-timeouts). |

### Promises, callbacks and errors

Every method works both ways:

- **Without a callback** it returns a Promise of the response body. A failed call rejects the Promise.
- **With a callback** as the last argument it calls `callback(error, body)` and returns nothing. The callback can come right after the last argument you use, so `api.users.getUsers(callback)` works.

When a call fails, the error is an `Error` with these extra fields:

| Field          | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| `error.status` | HTTP status code. `undefined` for network errors.                 |
| `error.method` | HTTP method of the failed request.                                |
| `error.url`    | Path of the failed request, for example `users/123`.              |
| `error.data`   | Response body, if any. `error.message` holds its text.            |
| `error.cause`  | The original error, for network errors.                           |

### Rate limits

Schoox counts calls per API key in one-minute windows. Any endpoint can return `429 Too Many Requests` once the limit is reached, including `usage.getUsage`, which also counts against the limit.

```js
try {
	const users = await api.users.getUsers({ limit: 100 });
} catch (err) {
	if (err.status === 429) {
		// Wait for the next one-minute window, then retry.
	}
}
```

### Proxies and timeouts

Requests go through Node's built-in `fetch`. Unlike axios (used before 3.1), it does not read the `HTTP_PROXY` and `HTTPS_PROXY` environment variables on most Node versions. To use a proxy, pass your own `fetch`, for example with the `undici` package:

```js
const { ProxyAgent, fetch } = require('undici');

const agent = new ProxyAgent('http://proxy.example.com:8080');
const api = new Schoox(acadId, apiKey, 'prod', {
	fetch: (url, init) => fetch(url, { ...init, dispatcher: agent }),
});
```

There is no timeout by default. To add one:

```js
const api = new Schoox(acadId, apiKey, 'prod', {
	fetch: (url, init) => fetch(url, { ...init, signal: AbortSignal.timeout(30000) }),
});
```

## Argument order

Methods take their arguments in this order, leaving out any the endpoint does not use:

1. IDs from the path (`userId`, `courseId`, ...)
2. `options`: query parameters, always optional
3. `requestObject`: the request body
4. `callback`, optional

Type definitions in `api/schoox.d.ts` give VS Code and TypeScript hints for every method and parameter. Field names match the Schoox docs.

## Modules

| Module            | Covers                                                                 |
| ----------------- | ---------------------------------------------------------------------- |
| `api.users`       | Users: list, details, create, invite, edit, remove, roles, jobs, units, course and learning path assignment, lecture progress |
| `api.units`       | Units, including archived units                                         |
| `api.aboves`      | Above Units                                                             |
| `api.jobs`        | Jobs, including bulk create and edit                                    |
| `api.types`       | Above Unit types                                                        |
| `api.dashboard`   | Training dashboards for users, courses, learning paths and exams        |
| `api.courses`     | Courses, lectures, exams, coupons, completion, self-enrollment          |
| `api.curriculums` | Learning Paths                                                          |
| `api.exams`       | Exams and exam results                                                  |
| `api.events`      | In-Class Training (`"ilt"`) and Virtual Classroom (`"vc"`) events        |
| `api.skills`      | Skills, skill groups, job and course links, assessments                 |
| `api.badges`      | Badges                                                                  |
| `api.content`     | Content library, categories, venues, timezones                          |
| `api.groups`      | Groups                                                                  |
| `api.usage`       | Remaining API calls                                                     |

## Examples

### Users

```js
api.users.getUsers({ role: 'employee', limit: 100 }, callback);
api.users.getUserDetails('jane@example.com', { is_email: true }, callback);
api.users.createandAddUser({ firstname: 'Jane', lastname: 'Doe', roles: ['employee'], email: 'jane@example.com', password: 'Str0ngPassword' }, callback);
api.users.inviteUser({ firstname: 'Jane', lastname: 'Doe', roles: ['employee'], email: 'jane@example.com' }, callback);
api.users.assignCourses(123, {}, { courses: [10, 11], dueDays: 14 }, callback);
api.users.reactivateUser('EMP-001', { external_id: true }, callback);
```

### Units, Above Units, Jobs and Types

```js
api.units.createUnit({ name: 'Austin', above_ids: [109], external_id: 'AUSTIN.TX' }, callback);
api.units.archiveUnit('Austin', { title: true }, callback);
api.aboves.listAboveUnits({ type_id: 6 }, callback);
api.jobs.editBulkJobs({}, [{ jobId: 876786, name: 'Shift Lead' }], callback);
api.types.listTypes(callback);
```

### Dashboard

```js
api.dashboard.getUsers('employee', { unitId: 4, limit: 100 }, callback);
api.dashboard.getUserCourses(123, {}, callback);
api.dashboard.getUsersDetailedCourseProgress(10, 123, {}, callback);
```

### Courses and Learning Paths

```js
api.courses.getCourses({ search: 'safety', limit: 100 }, callback);
api.courses.getCourseEnrolledUsers(10, { onlyCompleted: true, completionStartDate: '2026-01-01' }, callback);
api.courses.completeCourseByAdmin(10, { externalIds: false }, { users: [123, 456] }, callback);
api.curriculums.listCurriculums({ status: 'active' }, callback);
api.curriculums.listCurriculumCourses({ curriculumId: 8 }, callback);
```

### Exams

```js
api.exams.getEnrolledUsersInExam(4, { limit: 1000 }, callback);
```

### Events

Every events method takes the event type first: `"ilt"` (In-Class Training) or `"vc"` (Virtual Classroom).

```js
api.events.listEvents('ilt', { periodType: 'time_start', from: '2026-10-01', limit: 100 }, callback);
api.events.selfRegisterUsers('vc', 555, {}, { users: [123, 456] }, callback);
api.events.markEventAttendance('ilt', 555, { users: [{ userId: 123, status: 'attended', score: 90 }] }, callback);
```

### Skills

```js
api.skills.listSkills({ search: 'welding' }, callback);
api.skills.connectSkillToJob(3, 4, {}, { weight: 20 }, callback);
api.skills.assessUserSkill(3, 123, {}, { comment: 'Solid work', score: 20 }, callback);
```

### Badges, Content, Groups and Usage

```js
api.badges.awardBadge(77, [123, 456], callback);
api.content.listContent({ order_by: 'title', direction: 'asc' }, callback);
api.groups.addUserstoGroup(5, [123, 456], callback);
api.usage.getUsage(callback);
```

## Upgrading from 3.0

Version 3.1.0 changes nothing you need to update. Every method sends the same request as in 3.0.0. What is new:

- **Promises.** Leave out the callback and a method returns a Promise.
- **No dependencies.** axios was replaced by Node's built-in `fetch`. If you relied on the `HTTPS_PROXY` environment variable, see [Proxies and timeouts](#proxies-and-timeouts).
- **Type definitions** for editor hints.
- **IDs in paths are encoded.** A `%`, `/`, `?` or `#` in an ID or title used in the path is now sent encoded, so a unit title like `Store #12` reaches the right endpoint. Other values are sent as before.
- **`error.cause`** holds the original error for network errors.

## Upgrading from 2.x

Version 3.0.0 fixes several methods that did not work and changes a few behaviors:

- **Node.js 18 or newer** is required.
- **The API key is sent in the `X-API-KEY` header** instead of the query string.
- **Requests are no longer logged.** Pass `{ debug: true }` as the fourth constructor argument to log them.
- **Errors** are now `Error` objects with `status`, `method`, `url` and `data` (see above), instead of raw axios errors.
- **POST and DELETE callbacks** now receive the response body, the same as GET and PUT. Before, they received the whole axios response.
- **`users.reactivateUser`** now calls `PUT /users/{id}/reactivate`. The old endpoint is gone.
- **`curriculums.getUserCurriculums(userId, options, callback)`** now calls `/curriculums/user/{userId}`. The old `(options, callback)` form still works and calls `listCurriculums`.
- **`dashboard.getCourses`** takes `(options, callback)` with `search`, `start` and `limit`. The old `(role, callback)` form still works, but `role` is no longer sent.
- **`curriculums.getCurriculumStudents`** passes back `[]` when there are no students, instead of the text `No students found`.
- **`onlyCompleted`** is only sent when it is `true`. The API treats any value it receives, even `false`, as true.

These still work but are deprecated and will be removed in a future major version:

| Deprecated                               | Use instead                                    |
| ---------------------------------------- | ---------------------------------------------- |
| `users.addJob`                           | `jobs.createJob`                               |
| `users.editJob`, `deleteJob`, `listJobs` | `jobs.editJob`, `jobs.deleteJob`, `jobs.listJobs` |
| `users.editUnit(id, { request }, cb)`    | `units.editUnit(id, options, requestObject, cb)` |
| `users.createBulkUnits({ units }, cb)`   | `units.createBulkUnits(units, cb)`             |
| `users.listUnits`, `users.deleteUnit`    | `units.listUnits`, `units.deleteUnit`          |
| `users.listAboveUnits`                   | `aboves.listAboveUnits`                        |
| `dashboard.getUserCuriculums` (typo)     | `dashboard.getUserCurriculums`                 |
| `users.getRegisteredUsersFutureEvents`   | No longer in the Schoox docs                   |

## Development

Run the unit tests. They never contact Schoox: each test captures the request a method would send and checks its method, path, query and body. Every documented endpoint is covered.

```powershell
npm test
```

Run the read-only smoke test against the real API. It only sends GET requests and is skipped unless both variables are set.

```powershell
$env:SCHOOX_ACAD_ID = "your academy id"
$env:SCHOOX_API_KEY = "your api key"
npm run test:live
```

Each file in `api/calls` is a table with one row per endpoint. `api/endpoint.js` explains the row format and turns the tables into methods. To add an endpoint, add a row to the right table, a test in `tests/`, and its types to `api/schoox.d.ts`.

Format the code with Prettier:

```powershell
npm run format
```

## Author

👤 **Brandon L**

- Github: [@Spazz](https://github.com/Spazz)

## 🤝 Contributing

Contributions, issues and feature requests are welcome!<br />Feel free to check [issues page](https://github.com/Spazz/schoox-api/issues).

## Show your support

Give a ⭐️ if this project helped you!

## 📝 License

Copyright © 2023 [Brandon L](https://github.com/Spazz).<br />
This project is [MIT](https://github.com/Spazz/schoox-api/blob/master/LICENSE) licensed.

---
