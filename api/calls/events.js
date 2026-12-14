// In-Class Training ("ilt") and Virtual Classroom ("vc") Events have the same endpoints,
// under /events/ilt and /events/vc. Every method here takes the event type as its first argument.
//
// Body differences between the two types:
//   ilt uses days[] (with segments), passingScore, venue, venueSeats, location and marker.
//   vc uses sessions[] and completionPercentage.
//   markAttendance: ilt users have status and score; vc users mark absence with timeSpentInMinutes = 0.

const EVENT_TYPES = ['ilt', 'vc'];

/**
 * Builds the path for an event endpoint, or returns null when type is not "ilt" or "vc".
 */
function eventsUrl(type, path) {
	const eventType = typeof type === 'string' ? type.toLowerCase() : '';

	if (!EVENT_TYPES.includes(eventType)) {
		return null;
	}

	return `events/${eventType}${path || ''}`;
}

/**
 * Calls back with an error for a bad event type. Deferred so the callback
 * always runs after the method returns, the same as for a real request.
 */
function fail(type, callback) {
	const error = new Error(`Event type must be "ilt" or "vc", got "${type}".`);
	process.nextTick(callback, error, {});
}

module.exports = function (schoox) {
	return {
		//#region GET /events/:type
		/**
		 * Returns a list of Events for a specific date range, sorted by event ID.
		 *
		 * @param {string}      type                    Event type: "ilt" (In-Class Training) or "vc" (Virtual Classroom).
		 * @param {Object}      [options]               Optional parameters.
		 * @param {string}      [options.dateStart]     Start date for the events.
		 * @param {string}      [options.dateEnd]       End date for the events.
		 * @param {number}      [options.start]         Starting position.
		 * @param {number}      [options.limit]         Number of Events to return per request, up to 100. Default 20.
		 * @param {string}      [options.status]        "archived" or "canceled" returns those Events instead of active ones.
		 * @param {number}      [options.offset]        Starting position, same as start. A start above 0 wins.
		 * @param {string}      [options.search]        Returns Events whose title or description contains any of the words.
		 * @param {string}      [options.periodType]    Which date from and to filter on: "time_start", "time_end", "date_modified" or "date_created".
		 * @param {string}      [options.from]          Inclusive lower bound for periodType, in UTC, e.g. "2026-10-01".
		 * @param {string}      [options.to]            Inclusive upper bound for periodType, in UTC.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Array}       callback.body           Response body containing the list of events.
		 */
		listEvents: function (type, options, callback) {
			const url = eventsUrl(type);
			if (!url) return fail(type, callback);

			options = options || {};

			const req = {
				dateStart: options.dateStart,
				dateEnd: options.dateEnd,
				start: options.start,
				limit: options.limit,
				status: options.status,
				offset: options.offset,
				search: options.search,
				periodType: options.periodType,
				from: options.from,
				to: options.to,
			};

			schoox._get(url, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /events/:type/:eventid
		/**
		 * Returns the details of a specific Event.
		 *
		 * @param {string}      type                    Event type: "ilt" or "vc".
		 * @param {number}      eventId                 The ID of the event.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the event details.
		 */
		getEventDetails: function (type, eventId, callback) {
			const url = eventsUrl(type, `/${eventId}`);
			if (!url) return fail(type, callback);

			schoox._get(url, {}, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /events/:type/:eventid/offers
		/**
		 * Returns the bundled Offers of an Event. If the Event is not a Bundle, it returns only the main Event.
		 *
		 * @param {string}      type                    Event type: "ilt" or "vc".
		 * @param {number}      eventId                 The ID of the main event.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {number}      [options.start]         Starting position.
		 * @param {number}      [options.limit]         Number of Offers to return per request, up to 100. Default 20.
		 * @param {string}      [options.search]        Search string.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Array}       callback.body           Response body containing the offers.
		 */
		listEventOffers: function (type, eventId, options, callback) {
			const url = eventsUrl(type, `/${eventId}/offers`);
			if (!url) return fail(type, callback);

			options = options || {};

			const req = {
				start: options.start,
				limit: options.limit,
				search: options.search,
			};

			schoox._get(url, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /events/:type/:eventid/users
		/**
		 * Returns a list of an Event's registrants and instructors.
		 *
		 * @param {string}      type                        Event type: "ilt" or "vc".
		 * @param {number}      eventId                     The ID of the event.
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.onlyCompleted]     Return only learners who completed the Event. Only sent when true.
		 * @param {number}      [options.start]             Starting position.
		 * @param {number}      [options.limit]             Number of users to return per request, up to 100. Default 20.
		 * @param {string}      [options.search]            Returns users whose first or last name contains the text (3 letters or more).
		 * @param {string}      [options.periodType]        Which date from and to filter on: "date_registered" or "date_enrolled".
		 * @param {string}      [options.from]              Inclusive lower bound for periodType, in UTC.
		 * @param {string}      [options.to]                Inclusive upper bound for periodType, in UTC.
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body containing users and instructors.
		 */
		listEventUsers: function (type, eventId, options, callback) {
			const url = eventsUrl(type, `/${eventId}/users`);
			if (!url) return fail(type, callback);

			options = options || {};

			const req = {
				// The API only acts on exactly "true".
				onlyCompleted: options.onlyCompleted ? true : undefined,
				start: options.start,
				limit: options.limit,
				search: options.search,
				periodType: options.periodType,
				from: options.from,
				to: options.to,
			};

			schoox._get(url, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region GET /events/:type/:eventid/usersAttendanceData
		/**
		 * Returns the attendance data of the Users of an Event.
		 *
		 * @param {string}      type                    Event type: "ilt" or "vc".
		 * @param {number}      eventId                 The ID of the event.
		 * @param {Object}      [options]               Optional parameters.
		 * @param {number}      [options.start]         Starting position.
		 * @param {number}      [options.limit]         Number of users to return per request, up to 100. Default 20.
		 * @param {string}      [options.search]        Filter users by their name.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Array}       callback.body           Response body containing the attendance data.
		 */
		listEventAttendance: function (type, eventId, options, callback) {
			const url = eventsUrl(type, `/${eventId}/usersAttendanceData`);
			if (!url) return fail(type, callback);

			options = options || {};

			const req = {
				start: options.start,
				limit: options.limit,
				search: options.search,
			};

			schoox._get(url, req, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region POST /events/:type
		/**
		 * Creates a new Event. See the Schoox API docs for the full request object.
		 *
		 * @param {string}      type                                    Event type: "ilt" or "vc".
		 * @param {Object}      requestObject                           Request object schema.
		 * @param {string}      requestObject.title                     Required, title of the event.
		 * @param {string}      requestObject.description               Required, description of the event.
		 * @param {number}      requestObject.timeOffset                Timezone offset. See content.listTimezones.
		 * @param {number}      requestObject.timezoneId                Timezone ID. Takes precedence over timeOffset.
		 * @param {number}      requestObject.registrationDeadline      Required, hours before the event that users can register.
		 * @param {number}      requestObject.based                     Required, 1 for invitation-based, 2 for registration-based.
		 * @param {Array}       [requestObject.days]                    ilt only. Schedule, e.g. [{ date: "12/19/2022", from: { hours: 9, minutes: 0, meridian: "AM" }, to: {...} }]
		 * @param {Array}       [requestObject.sessions]                vc only. Sessions, e.g. [{ date: "12/19/2022", from: {...}, to: {...} }]
		 * @param {number}      [requestObject.courseId]                Course to connect the event to.
		 * @param {number}      [requestObject.curriculumId]            Learning Path to connect the event to.
		 * @param {Array}       [requestObject.schooxInstructors]       e.g. [{ id: 123, isPrimary: true }]
		 * @param {Function}    callback                                Callback function to handle the response.
		 * @param {string}      callback.error                          Error message if any.
		 * @param {Object}      callback.body                           Response body containing the created event.
		 */
		createEvent: function (type, requestObject, callback) {
			const url = eventsUrl(type);
			if (!url) return fail(type, callback);

			schoox._post(url, {}, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /events/:type/:eventid
		/**
		 * Edits an existing Event. Takes the same request object as createEvent, except based, courseId and curriculumId cannot be changed.
		 *
		 * @param {string}      type                    Event type: "ilt" or "vc".
		 * @param {number}      eventId                 The ID of the event.
		 * @param {Object}      requestObject           Request object schema. See createEvent.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the result of the operation.
		 */
		editEvent: function (type, eventId, requestObject, callback) {
			const url = eventsUrl(type, `/${eventId}`);
			if (!url) return fail(type, callback);

			schoox._put(url, {}, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region DELETE /events/:type/:eventid
		/**
		 * Deletes an existing Event.
		 *
		 * @param {string}      type                    Event type: "ilt" or "vc".
		 * @param {number}      eventId                 The ID of the event.
		 * @param {Function}    callback                Callback function to handle the response.
		 * @param {string}      callback.error          Error message if any.
		 * @param {Object}      callback.body           Response body containing the result of the operation.
		 */
		deleteEvent: function (type, eventId, callback) {
			const url = eventsUrl(type, `/${eventId}`);
			if (!url) return fail(type, callback);

			schoox._delete(url, {}, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /events/:type/:eventid/convertToBundle
		/**
		 * Converts an Event to an Offers Bundle and adds Offers as custom repetition dates. Only registration-based Events can be converted.
		 *
		 * @param {string}      type                            Event type: "ilt" or "vc".
		 * @param {number}      eventId                         The ID of the event.
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {string}      requestObject.canMulti          Required, "yes" (multiple offers), "no" (one offer) or "all" (must attend all).
		 * @param {boolean}     [requestObject.mustRetake]      Only when canMulti is "yes". Users must re-attend every retakeEvery months.
		 * @param {number}      [requestObject.retakeEvery]     Only when mustRetake is true. Months between retakes.
		 * @param {Array}       requestObject.customOffers      Required, e.g. [{ date: "04/14/2022" }, { date: "04/15/2022" }]
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body containing the result of the operation.
		 */
		convertEventToBundle: function (type, eventId, requestObject, callback) {
			const url = eventsUrl(type, `/${eventId}/convertToBundle`);
			if (!url) return fail(type, callback);

			schoox._put(url, {}, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /events/:type/:eventid/addOffers
		/**
		 * Adds more Offers (max. 60 per request, 6000 in total) to an Event that is already a Bundle.
		 *
		 * @param {string}      type                            Event type: "ilt" or "vc".
		 * @param {number}      eventId                         The ID of the event.
		 * @param {Object}      requestObject                   Request object schema.
		 * @param {Array}       requestObject.customOffers      Required, e.g. [{ date: "04/14/2022" }]
		 * @param {Function}    callback                        Callback function to handle the response.
		 * @param {string}      callback.error                  Error message if any.
		 * @param {Object}      callback.body                   Response body containing the result of the operation.
		 */
		addEventOffers: function (type, eventId, requestObject, callback) {
			const url = eventsUrl(type, `/${eventId}/addOffers`);
			if (!url) return fail(type, callback);

			schoox._put(url, {}, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /events/:type/:eventid/selfRegister
		/**
		 * Registers up to 10 users in an Event on their behalf, as if each user had registered from the Event page.
		 * Users who are not eligible are reported as "failed". For a Bundle, use the ID of one of its Offers.
		 *
		 * @param {string}      type                        Event type: "ilt" or "vc".
		 * @param {number}      eventId                     The ID of the event or offer.
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.externalIds]       When true, the IDs in users are the users' external IDs.
		 * @param {Object}      requestObject               Request object schema.
		 * @param {Array}       requestObject.users         Required, array of user IDs (max. 10).
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body containing the result for each user.
		 */
		selfRegisterUsers: function (
			type,
			eventId,
			options,
			requestObject,
			callback,
		) {
			const url = eventsUrl(type, `/${eventId}/selfRegister`);
			if (!url) return fail(type, callback);

			options = options || {};

			const req = {
				externalIds: options.externalIds,
			};

			schoox._put(url, req, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /events/:type/:eventid/cancelRegistration
		/**
		 * Cancels the registration of up to 10 users in an Event on their behalf. Only registrations the users made themselves can be cancelled.
		 *
		 * @param {string}      type                        Event type: "ilt" or "vc".
		 * @param {number}      eventId                     The ID of the event or offer.
		 * @param {Object}      [options]                   Optional parameters.
		 * @param {boolean}     [options.externalIds]       When true, the IDs in users are the users' external IDs.
		 * @param {Object}      requestObject               Request object schema.
		 * @param {Array}       requestObject.users         Required, array of user IDs (max. 10).
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body containing the result for each user.
		 */
		cancelEventRegistration: function (
			type,
			eventId,
			options,
			requestObject,
			callback,
		) {
			const url = eventsUrl(type, `/${eventId}/cancelRegistration`);
			if (!url) return fail(type, callback);

			options = options || {};

			const req = {
				externalIds: options.externalIds,
			};

			schoox._put(url, req, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion

		//#region PUT /events/:type/:eventid/markAttendance
		/**
		 * Sets the attendance of up to 50 users in an Event. For a Bundle, use the ID of the Offer the users attended.
		 *
		 * @param {string}      type                        Event type: "ilt" or "vc".
		 * @param {number}      eventId                     The ID of the event or offer.
		 * @param {Object}      requestObject               Request object schema.
		 * @param {Array}       requestObject.users         Required, e.g. ilt: [{ userId: 123, status: "attended", timeSpentInMinutes: 90, score: 85 }]
		 *                                                  vc: [{ userId: 123, timeSpentInMinutes: 60 }] (0 marks the user absent).
		 * @param {Function}    callback                    Callback function to handle the response.
		 * @param {string}      callback.error              Error message if any.
		 * @param {Object}      callback.body               Response body containing the result for each user.
		 */
		markEventAttendance: function (type, eventId, requestObject, callback) {
			const url = eventsUrl(type, `/${eventId}/markAttendance`);
			if (!url) return fail(type, callback);

			schoox._put(url, {}, requestObject, function (error, body) {
				callback(error, body);
			});
		},
		//#endregion
	};
};
