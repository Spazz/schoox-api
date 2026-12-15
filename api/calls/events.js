// Endpoint table for the events module. See api/endpoint.js for the row format.
const { onlyTrue } = require('../endpoint');

const EVENT_TYPES = ['ilt', 'vc'];

/** Checks and lowercases the event type ("ilt" or "vc"). */
function eventType(args) {
	const type = typeof args.type === 'string' ? args.type.toLowerCase() : '';
	if (!EVENT_TYPES.includes(type)) {
		return `Event type must be "ilt" or "vc", got "${args.type}".`;
	}
	args.type = type;
}

module.exports = {
	//#region GET /events/:type
	/** Returns a list of Events for a specific date range, sorted by event ID. */
	listEvents: {
		get: 'events/:type',
		args: ['type', 'options'],
		validate: eventType,
		query: [
			'dateStart',
			'dateEnd',
			'start',
			'limit',
			'status',
			'offset',
			'search',
			'periodType',
			'from',
			'to',
		],
	},
	//#endregion

	//#region GET /events/:type/:eventid
	/** Returns the details of a specific Event. */
	getEventDetails: {
		get: 'events/:type/:eventId',
		args: ['type', 'eventId'],
		validate: eventType,
	},
	//#endregion

	//#region GET /events/:type/:eventid/offers
	/** Returns the bundled Offers of an Event. If the Event is not a Bundle, it returns only the main Event. */
	listEventOffers: {
		get: 'events/:type/:eventId/offers',
		args: ['type', 'eventId', 'options'],
		validate: eventType,
		query: ['start', 'limit', 'search'],
	},
	//#endregion

	//#region GET /events/:type/:eventid/users
	/** Returns a list of an Event's registrants and instructors. */
	listEventUsers: {
		get: 'events/:type/:eventId/users',
		args: ['type', 'eventId', 'options'],
		validate: eventType,
		query: [
			'onlyCompleted',
			'start',
			'limit',
			'search',
			'periodType',
			'from',
			'to',
		],
		format: { onlyCompleted: onlyTrue },
	},
	//#endregion

	//#region GET /events/:type/:eventid/usersAttendanceData
	/** Returns the attendance data of the Users of an Event. */
	listEventAttendance: {
		get: 'events/:type/:eventId/usersAttendanceData',
		args: ['type', 'eventId', 'options'],
		validate: eventType,
		query: ['start', 'limit', 'search'],
	},
	//#endregion

	//#region POST /events/:type
	/** Creates a new Event. See the Schoox API docs for the full request object. */
	createEvent: {
		post: 'events/:type',
		args: ['type', 'requestObject'],
		validate: eventType,
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /events/:type/:eventid
	/** Edits an existing Event. Takes the same request object as createEvent, except based, courseId and curriculumId cannot be changed. */
	editEvent: {
		put: 'events/:type/:eventId',
		args: ['type', 'eventId', 'requestObject'],
		validate: eventType,
		body: 'requestObject',
	},
	//#endregion

	//#region DELETE /events/:type/:eventid
	/** Deletes an existing Event. */
	deleteEvent: {
		delete: 'events/:type/:eventId',
		args: ['type', 'eventId'],
		validate: eventType,
	},
	//#endregion

	//#region PUT /events/:type/:eventid/convertToBundle
	/** Converts an Event to an Offers Bundle and adds Offers as custom repetition dates. Only registration-based Events can be converted. */
	convertEventToBundle: {
		put: 'events/:type/:eventId/convertToBundle',
		args: ['type', 'eventId', 'requestObject'],
		validate: eventType,
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /events/:type/:eventid/addOffers
	/** Adds more Offers (max. 60 per request, 6000 in total) to an Event that is already a Bundle. */
	addEventOffers: {
		put: 'events/:type/:eventId/addOffers',
		args: ['type', 'eventId', 'requestObject'],
		validate: eventType,
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /events/:type/:eventid/selfRegister
	/** Registers up to 10 users in an Event on their behalf, as if each user had registered from the Event page. Users who are not eligible are reported as "failed". For a Bundle, use the ID of one of its Offers. */
	selfRegisterUsers: {
		put: 'events/:type/:eventId/selfRegister',
		args: ['type', 'eventId', 'options', 'requestObject'],
		validate: eventType,
		query: ['externalIds'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /events/:type/:eventid/cancelRegistration
	/** Cancels the registration of up to 10 users in an Event on their behalf. Only registrations the users made themselves can be cancelled. */
	cancelEventRegistration: {
		put: 'events/:type/:eventId/cancelRegistration',
		args: ['type', 'eventId', 'options', 'requestObject'],
		validate: eventType,
		query: ['externalIds'],
		body: 'requestObject',
	},
	//#endregion

	//#region PUT /events/:type/:eventid/markAttendance
	/** Sets the attendance of up to 50 users in an Event. For a Bundle, use the ID of the Offer the users attended. */
	markEventAttendance: {
		put: 'events/:type/:eventId/markAttendance',
		args: ['type', 'eventId', 'requestObject'],
		validate: eventType,
		body: 'requestObject',
	},
	//#endregion
};
