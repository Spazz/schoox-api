# Schoox API Wrapper: Review and Completion Plan

Reviewed against the live Schoox API documentation at https://app.schoox.com/api-docs on 2026-12-14.
The docs list 151 endpoints across 15 sections. This wrapper currently has code for 64 of them, and 14 of those 64 have bugs that stop them from working. That puts it at about 40% complete, not the 80% the README says.

**Status: complete.** All 8 phases are done. All 151 endpoints are implemented, and the unit tests call every one of them. Nothing has been run against the live API yet: use `npm run test:live` with real credentials to check. Neither 3.0.0 nor 3.1.0 is published to npm yet.

**Update for 3.1.0:** the code template in 2.1 has been replaced. Each file in `api/calls` is now a table with one row per endpoint, and `api/endpoint.js` turns the rows into methods. Methods return a Promise when no callback is given (the Promise support from 1.6). axios was replaced by Node's built-in `fetch`, and `api/schoox.d.ts` holds the type definitions. Every method name and signature is unchanged: a recording of all 202 requests the tests send was identical before and after the change. The bulk limit checks from 1.6 were not done.

Part 1 lists what should change in the existing code. Part 2 is the plan to finish the wrapper. All new code follows the format that `users.js` and `dashboard.js` already use. Appendix A has every endpoint and its status.

---

## Part 1: Recommended updates

### 1.1 Core client (`api/schoox.js`)

| # | Issue | Recommendation |
|---|-------|----------------|
| C1 | `_post(url, requestObject, callback)` takes no query parameters, but other code calls it with 4 arguments (`createBulkUnits`). Several POST endpoints also need query parameters (`external_id` on `POST /skills/users/bulk` and `POST /skills/{skillId}/users/{userId}`). | Change it to `_post(url, parameters, requestObject, callback)` so it matches `_put`. Update the 3 places that call `_post` today. |
| C2 | `_post` and `_delete` pass back the whole axios `response`, but `_get` and `_put` pass back `response.data`. Callers get a different shape depending on the HTTP verb. | Pass back `response.data` from all four helpers. |
| C3 | Every request runs `console.log('GET:', url)`. That fills the logs of anyone using the package. | Remove these logs, or only print them when the caller sets a `debug` option. |
| C4 | The API key is sent in the query string, so it ends up in proxy and server access logs. | The docs now accept an `X-API-KEY` header. Send `apikey` that way and keep `acadId` in the query string. |
| C5 | Errors come back as raw axios errors. A 429 (rate limit) looks the same as any other failure. | Pass back a small error object with `status`, `message` (the response body is plain text on 400, 401 and 429), and `url`. Users can then check `err.status === 429`. |
| C6 | `fs` and `path` are imported but only used in commented-out code. | Delete the unused imports and the commented-out `_loadCalls`. |
| C7 | The `stage` URL (`https://staging.schoox.com/api/v1`) is not mentioned anywhere in the current docs. | Check it with Schoox support. If you can't confirm it, let the caller pass a full `baseURL` instead. |
| C8 | `xtend` is a dependency only to merge two objects. | Use `{ ...parameters, ...credentials }` and drop the dependency. |
| C9 | `engines` says `node >= 8`, but the code uses private class fields (Node 12 and up), and axios 1.x needs newer Node too. | Set `"node": ">=18"`. |

### 1.2 Bugs in existing methods

These were confirmed by running each method against stubbed HTTP helpers (no network calls).

| # | Method | Problem | Fix |
|---|--------|---------|-----|
| B1 | `badges.awardBadge` | Calls `_put` with 3 arguments, so the function gets sent as the request body and the callback never runs. Also sends a bare array, but the API wants `{ "user_ids": [...] }`. | `schoox._put(\`badges/${badgeId}/award\`, {}, { user_ids: users }, cb)` |
| B2 | `groups.addUserstoGroup` | Same problem as B1. | `schoox._put(\`groups/${groupId}/associate\`, {}, { user_ids: userIds }, cb)` |
| B3 | `curriculums.getUserCurriculums` | Throws `userId is not defined`. It also points at `/curriculums`, which is now "List of Learning Paths". The per-user list has its own endpoint. | Split into `listCurriculums(options, cb)` for `GET /curriculums` and `getUserCurriculums(userId, options, cb)` for `GET /curriculums/user/{userId}`. |
| B4 | `curriculums.getCurriculumDetails` | Path is `curriculum/{id}`, but it should be `curriculums/{id}`. | Fix the path. |
| B5 | `curriculums.completeCurriculumByAdmin` | Sends `users` as the whole body. The API wants `{ users: [...], certificatePdfBase64 }`. | Build the body object the same way `courses.completeCourseByAdmin` does. |
| B6 | `courses.completeCourseByAdmin` | Body key is `userIds`, but the API wants `users`. Missing the `courseExternalId` query parameter. | Rename the key and add the parameter. |
| B7 | `courses.issueCustomCertificate` | Leaves out the required `users` array. Missing `courseExternalId`. | Add both. |
| B8 | `users.updateUsersJobs` | Defined twice. The second definition replaces the first, and it throws `args is not defined`. | Delete the second definition (around line 527). |
| B9 | `users.createBulkUnits` | Calls `_post` with 4 arguments. Sends `{}` as the body, then crashes trying to call an array as the callback. | Fixed by C1. Move to `units.js` (see 1.4). |
| B10 | `users.deleteUnit` | Calls `_delete(url, cb)` with no parameters, so the callback never runs. Ignores `title` and `external_id`. | `schoox._delete(\`units/${unitId}\`, { title, external_id }, cb)` |
| B11 | `users.reactivateUser` | Uses `POST /users/{id}`. The docs now say `PUT /users/{userId}/reactivate?external_id=`. Also leaks an implicit global `requestObject`. | Rewrite to use `_put` on the new path. |
| B12 | `dashboard.getUsersEnrolledinCourse` | Sends `jobId: options.unitId`, so the job filter gets the unit ID. | `jobId: options.jobId` |
| B13 | `dashboard.getListofCurriculums` | Calls `curriculums` instead of `dashboard/curriculums`. | Fix the path. |
| B14 | `dashboard.getCourses(role, cb)` | The API no longer takes `role` here. It takes `search`, `start` and `limit`. | Change to `getCourses(options, cb)`. |

### 1.3 Smaller fixes

- **Missing `options` crashes.** Methods like `exams.getAcademyExams(undefined, cb)` throw `Cannot read properties of undefined`. Add `options = options || {};` as the first line of every method that takes options.
- **Leftover credentials.** `courses.getUserCourses` and `curriculums.getUserCurriculums/getCurriculumStudents` copy `options.acadId` and `options.apikey` into the request. The core already adds these, so remove them.
- **Implicit global.** In `users.createandAddUser`, the `required` object is unused and becomes a global variable. Delete it, or make it a `const` and actually check it.
- **Missing parameters in the docs** (add them to the request and the JSDoc):
  - `users.getUserDetails`: `is_email`
  - `users.addJob` / `editJob`: `description`
  - `courses.getCourses`: `ids`, `courseExternalId` (and `skills` has to be sent as a JSON array string, like `"[1,2,3]"`)
  - `courses.getCourseEnrolledUsers`: `completionStartDate`, `completionEndDate`
  - `dashboard.getUsers`, `getUsersEnrolledinCourse`, `getEnrolledUsersInCurriculum`, `getEnrolledUsersInExam`: `includeResources`
- **`dashboard.getUsers(role = 'employee', options, cb)`.** Every other method reads `role` from `options`. Leave the old signature working, but also accept `role` in `options`.
- **Typo.** `dashboard.getUserCuriculums` should be `getUserCurriculums`. Add the correct name and keep the old one as an alias.
- **Wrong region labels.** `badges.js` says `//#region GET /content` above `listBadges`. In `users.js`, `//#region POST /users` sits above `reactivateUser`, and `//#region DEL /units/:userid` should be `:unitid`. Two dashboard regions have no `//#endregion`.
- **Removed endpoint.** `users.getRegisteredUsersFutureEvents` calls `GET /users/{eventid}/events`, which is no longer in the docs. Remove it, or mark it `@deprecated` until you confirm it still works.
- **Plain-text "no results."** `GET /curriculums/{id}/students` returns `200` with the plain-text body `No students found` when there are no rows. Turn that into `[]` in `getCurriculumStudents`.

### 1.4 Structure

- The docs list Units, Above Units, Jobs and Types as their own sections. Today that code is in `users.js`. Move it into `units.js`, `aboves.js`, `jobs.js` and `types.js`, and keep thin aliases in `users.js` for one major version so nothing breaks.
- Indentation is mixed: `users.js`, `dashboard.js` and `schoox.js` use tabs, and the other files use 2 spaces. Add a `.prettierrc` with `{ "useTabs": true, "singleQuote": true }` and format every file once.
- There is no `LICENSE` file, but the README and `package.json` say MIT. Add one.

### 1.5 README

- The usage example calls `schooxAPI('id', 'key')` without `new`. That throws `Class constructor Schoox cannot be invoked without 'new'`. Change it to `const api = new schooxAPI(...)`.
- Change "80% complete" and the module list so they match Appendix A.
- The example key and academy ID are Schoox's public sample values, so leaving them in is fine. A note saying that would help.
- Document the rate limit. Usage is counted per API key in one-minute windows, every endpoint can return `429`, and `GET /usage` also counts against the limit.

### 1.6 Optional

- **Promise support.** Have each helper return a Promise when no callback is given. Existing callback code keeps working. This would mean every method passes `callback` through instead of wrapping it, which is a bigger change, so do it after Part 2.
- **Bulk limits.** Many endpoints have limits per request (10 users, 100 units, 200 jobs, 50 attendance rows, 60 offers). The wrapper could pass back a clear error before sending a request that's over the limit.

---

## Part 2: Plan to finish the wrapper

### 2.1 Code template (used for 3.0; replaced by endpoint tables in 3.1)

New methods should look like the existing `users.js` and `dashboard.js` methods: tabs, a `//#region VERB /path` block, JSDoc with aligned columns, a `req` object that names each query parameter, and the `function (error, body) { callback(error, body); }` wrapper.

**GET with path ID and query options**

```js
		//#region GET /units/:unitid
		/**
		 * Get the details of a unit like name, external id, above unit details.
		 *
		 * @param {string}      unitId                  The ID of the unit.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {boolean}     [options.external_id]   Sets whether the ID given is the external ID of the Unit. By default, the value is "false".
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the details of the unit.
		 */
		getUnitDetails: function (unitId, options, callback) {
			options = options || {};

			const req = {
				external_id: options.external_id,
			};

			schoox._get(`units/${unitId}`, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion
```

**PUT/POST with query options and a request body**

```js
		//#region PUT /users/:userid/courses
		/**
		 * Assigns one or more courses (max. 10/request) to a user.
		 *
		 * @param {string}      userId                          The ID of the user.
		 * @param {Object}      [options]                       Optional parameters.
		 * @param {boolean}     [options.external_id]           Sets whether the ID given is the external ID of the User.
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {Array}       requestObject.courses           Array of course IDs.
		 * @param {number}      [requestObject.dueDays]         Days until the assignment is due.
		 * @param {string}      [requestObject.message]         Message sent to the user.
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body containing the result of the operation.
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
				}
			);
		},
		//#endregion
```

**Rules**

1. Arguments go in this order: path IDs, then `options` (query), then `requestObject` (body), then `callback`. Leave out `options` when the endpoint has no query parameters, and leave out `requestObject` when it has no body.
2. Put every query parameter from the docs into `req` by name. Don't forward `options` as-is (some current methods do).
3. Send the body as the API expects it. Wrap it in an object (like `{ user_ids }`) only when the docs say to.
4. Name methods `list*` for collections, `get*` for single items, and `create*`, `edit*`, `delete*`, `assign*`, `connect*` for changes. Keep existing method names as they are.
5. Register each new file in the `Schoox` constructor: `this.units = require('./calls/units')(this);`

### 2.2 Phases

Each phase ends with its unit tests passing (see Phase 7). Commit at the end of each one.

**Phase 1: Core client** (`api/schoox.js`)
- C1 through C9 from Part 1.
- Update the 3 existing `_post` calls in `users.js` to the new signature.

**Phase 2: Fix existing methods**
- B1 through B14, and the smaller fixes in 1.3.

**Phase 3: Split out `units.js`, `aboves.js`, `jobs.js`, `types.js`**
- Move these methods from `users.js`: `listUnits`, `editUnit`, `createBulkUnits`, `deleteUnit` go to `units.js`. `listAboveUnits` goes to `aboves.js`. `addJob` (renamed `createJob`), `editJob`, `deleteJob`, `listJobs` go to `jobs.js`.
- In `users.js`, keep a one-line alias for each old name that calls the new method, and mark it `@deprecated`.
- Add the 18 missing endpoints:
  - **units.js (6):** `getUnitDetails`, `createUnit`, `archiveUnit`, `unarchiveUnit`, `deleteArchivedUnit`, `listArchivedUnits`
  - **aboves.js (5):** `getAboveUnitDetails`, `createAboveUnit`, `createBulkAboveUnits`, `editAboveUnit`, `deleteAboveUnit`
  - **jobs.js (2):** `createBulkJobs`, `editBulkJobs`
  - **types.js (5):** `listTypes`, `createType`, `createBulkTypes`, `editType`, `deleteType`

**Phase 4: Finish users, courses and curriculums** (16 endpoints)
- **users.js (10):** `createBulkUsers`, `inviteUser`, `inviteBulkUsers`, `removeUnitFromUser`, `removeAboveUnitFromUser`, `assignCourses`, `unassignCourses`, `assignCurricula`, `unassignCurricula`, `editLectureProgress`. `reactivateUser` is fixed in Phase 2.
- **courses.js (3):** `obligeToRetakeCourse`, `selfEnrollUsers`, `selfUnenrollUsers`
- **curriculums.js (3):** `getUserCurriculums` (new path, from B3), `listCurriculumCourses`, `obligeToRetakeCurriculum`. `listCurriculums` is added in Phase 2.

**Phase 5: `events.js`** (26 endpoints, 13 methods)

In-Class Training (`ilt`) and Virtual Classroom (`vc`) have the same 13 endpoints at `/events/ilt/...` and `/events/vc/...`. To keep it simple, each method takes `type` (`'ilt'` or `'vc'`) as its first argument, so there are 13 methods instead of 26. The JSDoc should mention the one body difference: ILT uses `days[]` and VC uses `sessions[]`.

| Method | Endpoint |
|--------|----------|
| `listEvents(type, options, cb)` | `GET /events/{type}` |
| `getEventDetails(type, eventId, cb)` | `GET /events/{type}/{eventId}` |
| `listEventOffers(type, eventId, options, cb)` | `GET /events/{type}/{eventId}/offers` |
| `listEventUsers(type, eventId, options, cb)` | `GET /events/{type}/{eventId}/users` |
| `listEventAttendance(type, eventId, options, cb)` | `GET /events/{type}/{eventId}/usersAttendanceData` |
| `createEvent(type, requestObject, cb)` | `POST /events/{type}` |
| `editEvent(type, eventId, requestObject, cb)` | `PUT /events/{type}/{eventId}` |
| `deleteEvent(type, eventId, cb)` | `DELETE /events/{type}/{eventId}` |
| `convertEventToBundle(type, eventId, requestObject, cb)` | `PUT /events/{type}/{eventId}/convertToBundle` |
| `addEventOffers(type, eventId, requestObject, cb)` | `PUT /events/{type}/{eventId}/addOffers` |
| `selfRegisterUsers(type, eventId, options, requestObject, cb)` | `PUT /events/{type}/{eventId}/selfRegister` |
| `cancelEventRegistration(type, eventId, options, requestObject, cb)` | `PUT /events/{type}/{eventId}/cancelRegistration` |
| `markEventAttendance(type, eventId, requestObject, cb)` | `PUT /events/{type}/{eventId}/markAttendance` |

**Phase 6: `skills.js`** (27 endpoints)

| Method | Endpoint |
|--------|----------|
| `listSkills(options, cb)` | `GET /skills` |
| `getSkillCourses(skillId, options, cb)` | `GET /skills/{skillId}/courses` |
| `getSkillJobs(skillId, options, cb)` | `GET /skills/{skillId}/jobs` |
| `getSkillAssessmentDetails(assessmentId, cb)` | `GET /skills/assessments/{assessmentId}` |
| `createSkills(requestObject, cb)` | `POST /skills` |
| `groupSkills(groupId, requestObject, cb)` | `PUT /skills/{groupId}/group` |
| `editSkillsGroup(groupId, requestObject, cb)` | `PUT /skills/{groupId}/group/edit` |
| `deleteSkillsGroup(groupId, cb)` | `DELETE /skills/{groupId}/group` |
| `editSkill(skillId, options, requestObject, cb)` | `PUT /skills/{skillId}` |
| `deleteSkill(skillId, options, cb)` | `DELETE /skills/{skillId}` |
| `connectSkillToJob(skillId, jobId, options, requestObject, cb)` | `PUT /skills/{skillId}/job/{jobId}` |
| `connectSkillsToJob(jobId, options, requestObject, cb)` | `PUT /skills/job/{jobId}/bulk` |
| `connectSkillsToJobs(options, requestObject, cb)` | `PUT /skills/jobs/bulk` |
| `getJobSkills(jobId, cb)` | `GET /skills/jobs/{jobId}` |
| `connectSkillToUser(skillId, userId, options, cb)` | `POST /skills/{skillId}/users/{userId}` |
| `connectSkillsToUsers(options, requestObject, cb)` | `POST /skills/users/bulk` |
| `getUserSkillAssessments(skillId, userId, cb)` | `GET /skills/{skillId}/users/{userId}/skillAssessments` |
| `removeSkillFromUser(skillId, userId, options, cb)` | `DELETE /skills/{skillId}/users/{userId}` |
| `getUserSkills(userId, options, cb)` | `GET /skills/users/{userId}` |
| `connectSkillToCourse(skillId, courseId, cb)` | `PUT /skills/{skillId}/course/{courseId}` |
| `connectSkillGroupToJob(groupId, jobId, cb)` | `PUT /skills/{groupId}/jobGroup/{jobId}` |
| `connectSkillGroupToCourse(groupId, courseId, cb)` | `PUT /skills/{groupId}/courseGroup/{courseId}` |
| `assessUserJobSkills(jobId, userId, options, requestObject, cb)` | `PUT /skills/{jobId}/jobSkillsAssessment/{userId}` |
| `assessUserSkill(skillId, userId, options, requestObject, cb)` | `PUT /skills/{skillId}/skillAssessment/{userId}` |
| `ungroupSkill(skillId, groupId, cb)` | `DELETE /skills/{skillId}/group/{groupId}` |
| `unlinkSkillFromCourse(skillId, courseId, cb)` | `DELETE /skills/{skillId}/course/{courseId}` |
| `unlinkSkillFromJob(skillId, jobId, cb)` | `DELETE /skills/{skillId}/job/{jobId}` |

**Phase 7: Tests**
- Use Node's built-in test runner (`node --test`), so there are no new dependencies.
- For each method, swap `schoox._get/_put/_post/_delete` for a stub and check the verb, path, query parameters and body it sends. These tests run without network access or a real API key.
- Tests live in `tests/` (not `test/`, which `.gitignore` excludes for local scripts). List each file in the `test` script in `package.json` so `npm test` never picks up the local `test/` folder.
- Optional: a smoke test that only runs when `SCHOOX_ACAD_ID` and `SCHOOX_API_KEY` are set, and only calls GET endpoints.

Run it on Windows with:

```powershell
npm test
```

**Phase 8: Docs and release**
- Update the README (see 1.5) and add a short example for each module.
- Add `LICENSE`.
- Release as **3.0.0**. Raising the Node minimum and fixing `reactivateUser`, `dashboard.getCourses` and `getUserCurriculums` all change behavior, so this is a major version.

### 2.3 Size of the work

| Phase | New endpoints | Fixed methods |
|-------|---------------|---------------|
| 1 Core | 0 | n/a |
| 2 Fixes | 0 | 14 |
| 3 Split modules | 18 | 0 (moved) |
| 4 Users, courses, curriculums | 16 | 0 |
| 5 Events | 26 | 0 |
| 6 Skills | 27 | 0 |
| **Total** | **87** | **14** |

With all phases done, the wrapper covers 151 of 151 endpoints.

---

## Appendix A: Endpoint coverage

Legend: OK = implemented. The B-numbers point to the Part 1 fix that each method needed.

### Users
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | GET /users | `users.getUsers` |
| OK | GET /users/{userId} | `users.getUserDetails` (add `is_email`) |
| OK | GET /users/{userId}/badges | `users.getuserBadges` |
| OK | POST /users | `users.createandAddUser` |
| OK | POST /users/bulk | `users.createBulkUsers` |
| OK | POST /users/invite | `users.inviteUser` |
| OK | POST /users/bulk/invite | `users.inviteBulkUsers` |
| OK | PUT /users/{userId} | `users.editUser` |
| OK | DELETE /users/{userId} | `users.removeUser` |
| OK | PUT /users/{userId}/reactivate | `users.reactivateUser` (B11) |
| OK | PUT /users/{userId}/roles | `users.updateUsersRoles` |
| OK | PUT /users/{userId}/jobs | `users.updateUsersJobs` (B8) |
| OK | PUT /users/{userId}/units | `users.addUnitsToUser` |
| OK | DELETE /users/{userId}/units/{unitId} | `users.removeUnitFromUser` |
| OK | PUT /users/{userId}/aboves | `users.addAboveUnitstoUser` |
| OK | DELETE /users/{userId}/aboves/{aboveId} | `users.removeAboveUnitFromUser` |
| OK | PUT /users/{userId}/courses | `users.assignCourses` |
| OK | PUT /users/{userId}/coursesUnassign | `users.unassignCourses` |
| OK | PUT /users/{userId}/curricula | `users.assignCurricula` |
| OK | PUT /users/{userId}/curriculaUnassign | `users.unassignCurricula` |
| OK | PUT /users/{userId}/lectures | `users.editLectureProgress` |

### Units (`units.js`)
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | GET /units/{unitId} | `units.getUnitDetails` |
| OK | GET /units | `units.listUnits` |
| OK | POST /units | `units.createUnit` |
| OK | POST /units/bulk | `units.createBulkUnits` |
| OK | PUT /units/{unitId} | `units.editUnit` (body has `newExternalId`) |
| OK | DELETE /units/{unitId} | `units.deleteUnit` |
| OK | PUT /units/{unitId}/archive | `units.archiveUnit` |
| OK | PUT /units/{unitId}/unArchive | `units.unarchiveUnit` |
| OK | DELETE /units/archived/{unitId} | `units.deleteArchivedUnit` |
| OK | GET /units/archived | `units.listArchivedUnits` |

### Above Units (`aboves.js`)
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | GET /aboves/{aboveId} | `aboves.getAboveUnitDetails` |
| OK | GET /aboves | `aboves.listAboveUnits` |
| OK | POST /aboves | `aboves.createAboveUnit` |
| OK | POST /aboves/bulk | `aboves.createBulkAboveUnits` |
| OK | PUT /aboves/{aboveId} | `aboves.editAboveUnit` |
| OK | DELETE /aboves/{aboveId} | `aboves.deleteAboveUnit` |

### Jobs (`jobs.js`)
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | POST /jobs | `jobs.createJob` |
| OK | POST /jobs/bulk | `jobs.createBulkJobs` |
| OK | PUT /jobs/{jobId} | `jobs.editJob` |
| OK | PUT /jobs/bulk | `jobs.editBulkJobs` (max 200) |
| OK | DELETE /jobs/{jobId} | `jobs.deleteJob` |
| OK | GET /jobs | `jobs.listJobs` |

### Types (`types.js`)
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | POST /types | `types.createType` |
| OK | POST /types/bulk | `types.createBulkTypes` |
| OK | PUT /types/{typeId} | `types.editType` |
| OK | DELETE /types/{typeId} | `types.deleteType` |
| OK | GET /types | `types.listTypes` |

### Dashboard
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | GET /dashboard/users | `dashboard.getUsers` (add `includeResources`) |
| OK | GET /dashboard/users/{userId}/courses | `dashboard.getUserCourses` |
| OK | GET /dashboard/users/{userId}/curriculums | `dashboard.getUserCuriculums` (typo) |
| OK | GET /dashboard/users/{userId}/exams | `dashboard.getUserExams` |
| OK | GET /dashboard/users/{userId}/ojts | `dashboard.getUserOJTS` |
| OK | GET /dashboard/users/{userId}/summary | `dashboard.getUserSummary` |
| OK | GET /dashboard/users/{userId}/manager | `dashboard.getUserManagerDashboard` |
| OK | GET /dashboard/courses | `dashboard.getCourses` (B14) |
| OK | GET /dashboard/courses/{courseId} | `dashboard.getUsersEnrolledinCourse` (B12) |
| OK | GET /dashboard/courses/{courseId}/users/{userId} | `dashboard.getUsersDetailedCourseProgress` |
| OK | GET /dashboard/curriculums | `dashboard.getListofCurriculums` (B13) |
| OK | GET /dashboard/curriculums/{curriculumId} | `dashboard.getEnrolledUsersInCurriculum` |
| OK | GET /dashboard/curriculums/{curriculumId}/users/{userId} | `dashboard.getUsersCurriculumProgress` |
| OK | GET /dashboard/exams | `dashboard.getListofExams` |
| OK | GET /dashboard/exams/{examId} | `dashboard.getEnrolledUsersInExam` |

### Courses
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | GET /courses | `courses.getCourses` (add `ids`, `courseExternalId`) |
| OK | GET /courses/user/{userId} | `courses.getUserCourses` |
| OK | GET /courses/categories | `courses.getUserCourseCategories` |
| OK | GET /courses/{courseId} | `courses.getCourseDetails` |
| OK | GET /courses/{courseId}/students | `courses.getCourseEnrolledUsers` (add date filters) |
| OK | GET /courses/{courseId}/lectures | `courses.getCourseLectures` |
| OK | GET /courses/{courseId}/exams | `courses.getCourseExams` |
| OK | GET /courses/{courseId}/coupons | `courses.getCourseCoupons` |
| OK | GET /courses/{courseId}/coupons/{couponId} | `courses.getCourseCouponEnrolledUsers` |
| OK | GET /courses/{courseId}/invitations | `courses.getCourseInvitations` |
| OK | GET /courses/{courseId}/skills | `courses.getCourseSkills` |
| OK | PUT /courses/{courseId}/completeByAdmin | `courses.completeCourseByAdmin` (B6) |
| OK | PUT /courses/{courseId}/issueCustomCertificate | `courses.issueCustomCertificate` (B7) |
| OK | PUT /courses/{courseId}/obligeToRetake | `courses.obligeToRetakeCourse` |
| OK | PUT /courses/{courseId}/selfEnroll | `courses.selfEnrollUsers` |
| OK | PUT /courses/{courseId}/selfUnenroll | `courses.selfUnenrollUsers` |

### Curriculums (Learning Paths)
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | GET /curriculums | `curriculums.listCurriculums` (B3) |
| OK | GET /curriculums/user/{userId} | `curriculums.getUserCurriculums` (B3) |
| OK | GET /curriculums/{curriculumId} | `curriculums.getCurriculumDetails` (B4) |
| OK | GET /curriculums/{curriculumId}/students | `curriculums.getCurriculumStudents` |
| OK | GET /curriculums/courses | `curriculums.listCurriculumCourses` |
| OK | PUT /curriculums/{curriculumId}/completeByAdmin | `curriculums.completeCurriculumByAdmin` (B5) |
| OK | PUT /curriculums/{curriculumId}/obligeToRetake | `curriculums.obligeToRetakeCurriculum` |

### Exams
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | GET /exams | `exams.getAcademyExams` |
| OK | GET /exams/{examId}/students | `exams.getEnrolledUsersInExam` |
| OK | GET /exams/{examId}/students/{userId} | `exams.getExamPerformanceForUser` |

### Events (`events.js`): 26 OK
All 13 endpoints under `/events/ilt` and the matching 13 under `/events/vc`. See Phase 5.

### Skills (`skills.js`): 27 OK
See Phase 6.

### Badges, Content, Groups, Usage
| Status | Endpoint | Method |
|--------|----------|--------|
| OK | GET /badges | `badges.listBadges` |
| OK | PUT /badges/{badgeId}/award | `badges.awardBadge` (B1) |
| OK | GET /content | `content.listContent` |
| OK | GET /content/categories | `content.listCategories` |
| OK | GET /content/venues | `content.listVenues` |
| OK | GET /content/timezones | `content.listTimezones` |
| OK | GET /groups | `groups.listGroups` |
| OK | PUT /groups/{groupId}/associate | `groups.addUserstoGroup` (B2) |
| OK | GET /usage | `usage.getUsage` |

### Not in the current docs
| Endpoint | Method | Action |
|----------|--------|--------|
| GET /users/{eventId}/events | `users.getRegisteredUsersFutureEvents` | Marked `@deprecated` |
