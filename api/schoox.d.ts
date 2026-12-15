// Type definitions for schoox. Every method can be called with a callback as its last
// argument, or without one to get a Promise of the response body.

declare class Schoox {
	/**
	 * Creates a new Schoox API client.
	 *
	 * @param acad_id Your academy ID.
	 * @param api_key Your academy API key.
	 * @param env "prod" (default), "stage", or a full base URL such as "https://api.schoox.com/v1".
	 * @param options Optional settings.
	 */
	constructor(
		acad_id: string | number,
		api_key: string,
		env?: string,
		options?: Schoox.ClientOptions,
	);

	/** Base URL every request is sent to. */
	baseURL: string;
	/** When true, logs the method and path of every request. */
	debug: boolean;

	usage: Schoox.UsageModule;
	users: Schoox.UsersModule;
	groups: Schoox.GroupsModule;
	exams: Schoox.ExamsModule;
	events: Schoox.EventsModule;
	dashboard: Schoox.DashboardModule;
	curriculums: Schoox.CurriculumsModule;
	courses: Schoox.CoursesModule;
	content: Schoox.ContentModule;
	badges: Schoox.BadgesModule;
	units: Schoox.UnitsModule;
	aboves: Schoox.AbovesModule;
	jobs: Schoox.JobsModule;
	types: Schoox.TypesModule;
	skills: Schoox.SkillsModule;
}

declare namespace Schoox {
	interface ClientOptions {
		/** When true, logs the method and path of every request. */
		debug?: boolean;
		/** A fetch function to use instead of the built-in one, for example to add a proxy or timeout. */
		fetch?: (url: string, init: any) => Promise<any>;
	}

	/** The Error every failed request returns. */
	interface SchooxError extends Error {
		/** HTTP status code. Undefined for network errors. 429 means the per-minute call limit was reached. */
		status?: number;
		/** HTTP method, such as "GET". */
		method: string;
		/** Path that was called, such as "users/123". */
		url: string;
		/** Response body, if any. */
		data?: any;
		/** The original error, for network errors. */
		cause?: unknown;
	}

	type Callback = (error: SchooxError | null, body: any) => void;

	/** "ilt" (In-Class Training) or "vc" (Virtual Classroom). Upper case is accepted too. */
	type EventType = 'ilt' | 'vc' | 'ILT' | 'VC';

	interface UsersModule {
		/**
		 * Retrieves a list of academy users based on the specified role.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of users.
		 */
		getUsers(options?: {
			/** Role of the users. Available values are: "employee", "customer", "instructor", and "member". Defaulted to employee */
			role?: string;
			/** Specify as "true" to list past employees if the given role is "employee". Default value is "false". */
			past?: boolean;
			/** Search by user's firstname or lastname. */
			search?: string;
			/** Above Unit's ID. */
			aboveId?: number | string;
			/** Unit's ID. */
			unitId?: number | string;
			/** Job's ID. */
			jobId?: number | string;
			/** Starting position. */
			start?: number;
			/** Number of users to return per request, up to a maximum of 100. Default value is 100. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Retrieves a list of academy users based on the specified role.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of users.
		 */
		getUsers(
			options:
				| {
						/** Role of the users. Available values are: "employee", "customer", "instructor", and "member". Defaulted to employee */
						role?: string;
						/** Specify as "true" to list past employees if the given role is "employee". Default value is "false". */
						past?: boolean;
						/** Search by user's firstname or lastname. */
						search?: string;
						/** Above Unit's ID. */
						aboveId?: number | string;
						/** Unit's ID. */
						unitId?: number | string;
						/** Job's ID. */
						jobId?: number | string;
						/** Starting position. */
						start?: number;
						/** Number of users to return per request, up to a maximum of 100. Default value is 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Retrieves details of a specific user.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the user.
		 */
		getUserDetails(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external_id of the user. By default, the value is "false". */
				external_id?: boolean | string;
				/** Sets whether the ID given is the user's email address. By default, the value is "false". */
				is_email?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Retrieves details of a specific user.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the user.
		 */
		getUserDetails(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external_id of the user. By default, the value is "false". */
						external_id?: boolean | string;
						/** Sets whether the ID given is the user's email address. By default, the value is "false". */
						is_email?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of user's academy badges.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of badges.
		 */
		getuserBadges(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external_id of the user. By default, the value is "false". */
				external_id?: boolean | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of user's academy badges.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of badges.
		 */
		getuserBadges(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external_id of the user. By default, the value is "false". */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * TODO: Finish the documentation here. Specifically the Jobs section.
		 * Creates and adds a user to the academy. Password is a mandatory field in order to create a user. If it is omitted, the user will be added through an academy invitation. Email, username or an external id are mandatory fields.
		 * Review the API documentation for more information regarding the details of this method.
		 *
		 * @param userDetails Details of the user to be created.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the created user
		 */
		createandAddUser(userDetails: {
			/** Username of the user. */
			username?: string;
			/** First name of the user. */
			firstname?: string;
			/** Middle name of the user. */
			middlename?: string;
			/** Last name of the user. */
			lastname?: string;
			/** Password of the user. */
			password?: string;
			/** Base64 encoded profile picture of the user. */
			profile_picture?: string;
			/** True/False to send welcome email to the user. */
			welcomeEmail?: boolean;
			/** Roles the employee should be added to. Available values are: "employee", "customer", "instructor", and "member" */
			roles?: any[];
			/** Email of the user. */
			email?: string;
			/** External IDs. */
			external_ids?: any[];
			/** Above Unit IDs. */
			above_ids?: any[];
			/** Unit IDs. */
			unit_ids?: any[];
			/** Arrays of jobs. */
			jobs?: any[];
			/** Language of the user. See the official API documentation for available languages. */
			language?: string;
			/** Format: YYYY-MM-DD. */
			hired_date?: string;
			/** Employee type of the user. */
			employee_type?: string;
			/** Employee number of the user. */
			employee_number?: string;
			/** Array of custom fields. */
			custom_fields?: any[];
			[key: string]: any;
		}): Promise<any>;
		/**
		 * TODO: Finish the documentation here. Specifically the Jobs section.
		 * Creates and adds a user to the academy. Password is a mandatory field in order to create a user. If it is omitted, the user will be added through an academy invitation. Email, username or an external id are mandatory fields.
		 * Review the API documentation for more information regarding the details of this method.
		 *
		 * @param userDetails Details of the user to be created.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the created user
		 */
		createandAddUser(
			userDetails: {
				/** Username of the user. */
				username?: string;
				/** First name of the user. */
				firstname?: string;
				/** Middle name of the user. */
				middlename?: string;
				/** Last name of the user. */
				lastname?: string;
				/** Password of the user. */
				password?: string;
				/** Base64 encoded profile picture of the user. */
				profile_picture?: string;
				/** True/False to send welcome email to the user. */
				welcomeEmail?: boolean;
				/** Roles the employee should be added to. Available values are: "employee", "customer", "instructor", and "member" */
				roles?: any[];
				/** Email of the user. */
				email?: string;
				/** External IDs. */
				external_ids?: any[];
				/** Above Unit IDs. */
				above_ids?: any[];
				/** Unit IDs. */
				unit_ids?: any[];
				/** Arrays of jobs. */
				jobs?: any[];
				/** Language of the user. See the official API documentation for available languages. */
				language?: string;
				/** Format: YYYY-MM-DD. */
				hired_date?: string;
				/** Employee type of the user. */
				employee_type?: string;
				/** Employee number of the user. */
				employee_number?: string;
				/** Array of custom fields. */
				custom_fields?: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Edits the details of a specific user.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters
		 * @param userData Object of all values you want updated on the user.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the updated user.
		 */
		editUser(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external_id of the user. By default, the value is "false". */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			userData: {
				/** Username of the user. */
				username?: string;
				/** First name of the user. */
				firstname?: string;
				/** Middle name of the user. */
				middlename?: string;
				/** Last name of the user. */
				lastname?: string;
				/** Password of the user. */
				password?: string;
				/** Base64 encoded profile picture */
				profile_picture?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Edits the details of a specific user.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters
		 * @param userData Object of all values you want updated on the user.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the updated user.
		 */
		editUser(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external_id of the user. By default, the value is "false". */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			userData: {
				/** Username of the user. */
				username?: string;
				/** First name of the user. */
				firstname?: string;
				/** Middle name of the user. */
				middlename?: string;
				/** Last name of the user. */
				lastname?: string;
				/** Password of the user. */
				password?: string;
				/** Base64 encoded profile picture */
				profile_picture?: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Deletes a specific user.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the deleted user.
		 */
		removeUser(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external. */
				external_id?: boolean | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Deletes a specific user.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the deleted user.
		 */
		removeUser(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external. */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Reactivates a Past Employee as Employee. You can use the User Id or his/her external_id.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		reactivateUser(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external. */
				external_id?: boolean | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Reactivates a Past Employee as Employee. You can use the User Id or his/her external_id.
		 *
		 * @param userid The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		reactivateUser(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external. */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Edit the roles of a given user. Available roles are: admin, training_manager, content_manager, professional_instructor, hourly_worker.
		 *
		 * @param userid Users ID.
		 * @param options Additional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the updated user.
		 */
		updateUsersRoles(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external. */
				external_id?: boolean | string;
				/** Array of roles. */
				roles?: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Edit the roles of a given user. Available roles are: admin, training_manager, content_manager, professional_instructor, hourly_worker.
		 *
		 * @param userid Users ID.
		 * @param options Additional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the updated user.
		 */
		updateUsersRoles(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external. */
						external_id?: boolean | string;
						/** Array of roles. */
						roles?: any[];
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Edit the jobs of a given user by an array of units/above units & their job Ids. User must be previously assigned to the specified units & above units.
		 *
		 * @param userid Users id.
		 * @param options Additional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the updated user.
		 */
		updateUsersJobs(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external. */
				external_id?: boolean | string;
				/** Array of jobs and which unit/above unit to attach the job to [{unit: 2002, jobs: 7160}, ...]. */
				jobs?: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Edit the jobs of a given user by an array of units/above units & their job Ids. User must be previously assigned to the specified units & above units.
		 *
		 * @param userid Users id.
		 * @param options Additional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the updated user.
		 */
		updateUsersJobs(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external. */
						external_id?: boolean | string;
						/** Array of jobs and which unit/above unit to attach the job to [{unit: 2002, jobs: 7160}, ...]. */
						jobs?: any[];
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Adds Units to a given User by an array of Unit Ids.
		 *
		 * @param userId ID of the user you want to add units to.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 */
		addUnitsToUser(
			userId: number | string,
			options?: {
				/** Sets whether the id given is the extenral_id of the User. By default, the value is "false". */
				external_id?: boolean;
				/** Sets whether the id given are the titles of the Units. By default, the value is "false". */
				title?: boolean;
				/** Array of Unit IDs you want added to the User */
				units?: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Adds Units to a given User by an array of Unit Ids.
		 *
		 * @param userId ID of the user you want to add units to.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 */
		addUnitsToUser(
			userId: number | string,
			options:
				| {
						/** Sets whether the id given is the extenral_id of the User. By default, the value is "false". */
						external_id?: boolean;
						/** Sets whether the id given are the titles of the Units. By default, the value is "false". */
						title?: boolean;
						/** Array of Unit IDs you want added to the User */
						units?: any[];
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Adds Above Units to a given User by an array of Unit Ids.
		 *
		 * @param userId Required, userID of the user you want to update above units on
		 * @param aboveUnits Required, above units you want to add to the user
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 */
		addAboveUnitstoUser(
			userId: number | string,
			aboveUnits: any[],
			options?: {
				/** Sets whether the userId given is the external_id of the User. */
				external_id?: boolean;
				/** Sets whether the values given are the titles of the Above Units. */
				title?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Adds Above Units to a given User by an array of Unit Ids.
		 *
		 * @param userId Required, userID of the user you want to update above units on
		 * @param aboveUnits Required, above units you want to add to the user
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 */
		addAboveUnitstoUser(
			userId: number | string,
			aboveUnits: any[],
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. */
						external_id?: boolean;
						/** Sets whether the values given are the titles of the Above Units. */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Checks whether users (max. 10/request) are registered in a future Event.
		 *
		 * @param eventid Required, ID of the event you want to check.
		 * @param userIDs Array of user IDs to check.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 * @deprecated This endpoint is no longer in the Schoox API documentation and may be removed.
		 */
		getRegisteredUsersFutureEvents(
			eventid: number | string,
			userIDs: any[],
		): Promise<any>;
		/**
		 * Checks whether users (max. 10/request) are registered in a future Event.
		 *
		 * @param eventid Required, ID of the event you want to check.
		 * @param userIDs Array of user IDs to check.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 * @deprecated This endpoint is no longer in the Schoox API documentation and may be removed.
		 */
		getRegisteredUsersFutureEvents(
			eventid: number | string,
			userIDs: any[],
			callback: Callback,
		): void;

		/**
		 * Creates and adds multiple users (maximum of 10) to the academy via a single request.
		 * Each user takes the same fields as createandAddUser. If a password is left out, that user is added through an academy invitation.
		 *
		 * @param users Array of user objects, e.g. [{ firstname, lastname, roles, email, above_ids, unit_ids, jobs }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created users.
		 */
		createBulkUsers(users: any[]): Promise<any>;
		/**
		 * Creates and adds multiple users (maximum of 10) to the academy via a single request.
		 * Each user takes the same fields as createandAddUser. If a password is left out, that user is added through an academy invitation.
		 *
		 * @param users Array of user objects, e.g. [{ firstname, lastname, roles, email, above_ids, unit_ids, jobs }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created users.
		 */
		createBulkUsers(users: any[], callback: Callback): void;

		/**
		 * Adds a user through an academy invitation. An email is mandatory.
		 *
		 * @param userDetails Details of the user to invite.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the invited user.
		 */
		inviteUser(userDetails: {
			/** Required, first name of the user. */
			firstname: string;
			/** Required, last name of the user. */
			lastname: string;
			/** Required, roles of the user, e.g. ["employee"]. */
			roles: any[];
			/** Email of the user. */
			email: string;
			/** Above Unit IDs to assign to the user. */
			above_ids?: any[];
			/** Unit IDs to assign to the user. */
			unit_ids?: any[];
			/** Jobs to assign, e.g. [{ unit_id: 4, jobs: [2455] }, { above_id: 18, jobs: [1] }] */
			jobs?: any[];
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Adds a user through an academy invitation. An email is mandatory.
		 *
		 * @param userDetails Details of the user to invite.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the invited user.
		 */
		inviteUser(
			userDetails: {
				/** Required, first name of the user. */
				firstname: string;
				/** Required, last name of the user. */
				lastname: string;
				/** Required, roles of the user, e.g. ["employee"]. */
				roles: any[];
				/** Email of the user. */
				email: string;
				/** Above Unit IDs to assign to the user. */
				above_ids?: any[];
				/** Unit IDs to assign to the user. */
				unit_ids?: any[];
				/** Jobs to assign, e.g. [{ unit_id: 4, jobs: [2455] }, { above_id: 18, jobs: [1] }] */
				jobs?: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Adds multiple users through academy invitations via a single request.
		 *
		 * @param users Array of user objects, each with the same fields as inviteUser.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the invited users.
		 */
		inviteBulkUsers(users: any[]): Promise<any>;
		/**
		 * Adds multiple users through academy invitations via a single request.
		 *
		 * @param users Array of user objects, each with the same fields as inviteUser.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the invited users.
		 */
		inviteBulkUsers(users: any[], callback: Callback): void;

		/**
		 * Removes a Unit from a given User.
		 *
		 * @param userId The ID of the user.
		 * @param unitId The ID of the unit, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		removeUnitFromUser(
			userId: number | string,
			unitId: number | string,
			options?: {
				/** Sets whether the unitId given is the title of the Unit. By default, the value is "false". */
				title?: boolean;
				/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
				external_id?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Removes a Unit from a given User.
		 *
		 * @param userId The ID of the user.
		 * @param unitId The ID of the unit, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		removeUnitFromUser(
			userId: number | string,
			unitId: number | string,
			options:
				| {
						/** Sets whether the unitId given is the title of the Unit. By default, the value is "false". */
						title?: boolean;
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Removes an Above Unit from a given User.
		 *
		 * @param userId The ID of the user.
		 * @param aboveId The ID of the above unit, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		removeAboveUnitFromUser(
			userId: number | string,
			aboveId: number | string,
			options?: {
				/** Sets whether the aboveId given is the title of the Above Unit. By default, the value is "false". */
				title?: boolean;
				/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
				external_id?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Removes an Above Unit from a given User.
		 *
		 * @param userId The ID of the user.
		 * @param aboveId The ID of the above unit, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		removeAboveUnitFromUser(
			userId: number | string,
			aboveId: number | string,
			options:
				| {
						/** Sets whether the aboveId given is the title of the Above Unit. By default, the value is "false". */
						title?: boolean;
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Assigns one or more courses (max. 10/request) to a user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		assignCourses(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, course IDs to assign. */
				courses: any[];
				/** Days until the assignment is due. */
				dueDays?: number;
				/** Message sent to the user. */
				message?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Assigns one or more courses (max. 10/request) to a user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		assignCourses(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, course IDs to assign. */
				courses: any[];
				/** Days until the assignment is due. */
				dueDays?: number;
				/** Message sent to the user. */
				message?: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Unassigns one or more courses (max. 10/request) from a user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unassignCourses(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, course IDs to unassign. */
				courses: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Unassigns one or more courses (max. 10/request) from a user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unassignCourses(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, course IDs to unassign. */
				courses: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Assigns one or more Learning Paths (max. 10/request) to a user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		assignCurricula(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, curriculum IDs to assign. */
				curricula: any[];
				/** Days until the assignment is due. */
				dueDays?: number;
				/** Message sent to the user. */
				message?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Assigns one or more Learning Paths (max. 10/request) to a user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		assignCurricula(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, curriculum IDs to assign. */
				curricula: any[];
				/** Days until the assignment is due. */
				dueDays?: number;
				/** Message sent to the user. */
				message?: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Unassigns one or more Learning Paths (max. 10/request) from a user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unassignCurricula(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, curriculum IDs to unassign. */
				curricula: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Unassigns one or more Learning Paths (max. 10/request) from a user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unassignCurricula(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, curriculum IDs to unassign. */
				curricula: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Adds or edits lecture progress for a user enrolled in a course.
		 * Up to 10 lectures per request, all from the same course. If any lecture fails validation, nothing is updated.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editLectureProgress(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, the ID of the course. */
				course_id: number | string;
				/** Required, e.g. [{ id: 40, progress: 100, total_time: 120 }]. total_time is in seconds. */
				lectures: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Adds or edits lecture progress for a user enrolled in a course.
		 * Up to 10 lectures per request, all from the same course. If any lecture fails validation, nothing is updated.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editLectureProgress(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, the ID of the course. */
				course_id: number | string;
				/** Required, e.g. [{ id: 40, progress: 100, total_time: 120 }]. total_time is in seconds. */
				lectures: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.jobs.createJob(jobDetails, callback).
		 */
		addJob(jobDetails?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.jobs.createJob(jobDetails, callback).
		 */
		addJob(jobDetails: any | undefined, callback: Callback): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.jobs.editJob(jobId, options, requestObj, callback).
		 */
		editJob(jobId?: any, options?: any, requestObj?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.jobs.editJob(jobId, options, requestObj, callback).
		 */
		editJob(
			jobId: any | undefined,
			options: any | undefined,
			requestObj: any | undefined,
			callback: Callback,
		): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.jobs.deleteJob(jobId, options, callback).
		 */
		deleteJob(jobId?: any, options?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.jobs.deleteJob(jobId, options, callback).
		 */
		deleteJob(
			jobId: any | undefined,
			options: any | undefined,
			callback: Callback,
		): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.jobs.listJobs(options, callback).
		 */
		listJobs(options?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.jobs.listJobs(options, callback).
		 */
		listJobs(options: any | undefined, callback: Callback): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.units.editUnit(unitId, options, requestObject, callback). Here the body is options.request.
		 */
		editUnit(unitId?: any, options?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.units.editUnit(unitId, options, requestObject, callback). Here the body is options.request.
		 */
		editUnit(
			unitId: any | undefined,
			options: any | undefined,
			callback: Callback,
		): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.units.createBulkUnits(units, callback). Here the units array is options.units.
		 */
		createBulkUnits(options?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.units.createBulkUnits(units, callback). Here the units array is options.units.
		 */
		createBulkUnits(options: any | undefined, callback: Callback): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.units.listUnits(options, callback).
		 */
		listUnits(options?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.units.listUnits(options, callback).
		 */
		listUnits(options: any | undefined, callback: Callback): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.units.deleteUnit(unitId, options, callback).
		 */
		deleteUnit(unitId?: any, options?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.units.deleteUnit(unitId, options, callback).
		 */
		deleteUnit(
			unitId: any | undefined,
			options: any | undefined,
			callback: Callback,
		): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.aboves.listAboveUnits(options, callback).
		 */
		listAboveUnits(options?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Use api.aboves.listAboveUnits(options, callback).
		 */
		listAboveUnits(options: any | undefined, callback: Callback): void;
	}

	interface UnitsModule {
		/**
		 * Get the details of a unit like name, external id, above unit details.
		 *
		 * @param unitId The ID of the unit, or its external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the unit.
		 */
		getUnitDetails(
			unitId: number | string,
			options?: {
				/** Sets whether the ID given is the external ID of the Unit. By default, the value is "false". */
				external_id?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Get the details of a unit like name, external id, above unit details.
		 *
		 * @param unitId The ID of the unit, or its external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the unit.
		 */
		getUnitDetails(
			unitId: number | string,
			options:
				| {
						/** Sets whether the ID given is the external ID of the Unit. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of Units of your Academy.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of units.
		 */
		listUnits(options?: {
			/** Search by Unit title. Comma separate for multiple search terms. */
			search?: string;
			/** Filter by Above Unit title. */
			search_above?: string;
			/** Filter Units by an Above Unit ID. */
			above_id?: number | string;
			/** List's starting position. */
			start?: number;
			/** Number of Units to return per request, up to a maximum of 100,000. Defaults to 100. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of Units of your Academy.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of units.
		 */
		listUnits(
			options:
				| {
						/** Search by Unit title. Comma separate for multiple search terms. */
						search?: string;
						/** Filter by Above Unit title. */
						search_above?: string;
						/** Filter Units by an Above Unit ID. */
						above_id?: number | string;
						/** List's starting position. */
						start?: number;
						/** Number of Units to return per request, up to a maximum of 100,000. Defaults to 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Creates a new Unit and connects it to Above Units, via an array of Above Unit IDs (above_ids) or an array of Above Unit names (above_names).
		 *
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created unit.
		 */
		createUnit(requestObject: {
			/** Required, name of the unit. */
			name: string;
			/** Above Unit IDs to connect the unit to. */
			above_ids?: any[];
			/** Above Unit names to connect the unit to, instead of above_ids. */
			above_names?: any[];
			/** External ID of the unit. */
			external_id?: boolean | string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Creates a new Unit and connects it to Above Units, via an array of Above Unit IDs (above_ids) or an array of Above Unit names (above_names).
		 *
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created unit.
		 */
		createUnit(
			requestObject: {
				/** Required, name of the unit. */
				name: string;
				/** Above Unit IDs to connect the unit to. */
				above_ids?: any[];
				/** Above Unit names to connect the unit to, instead of above_ids. */
				above_names?: any[];
				/** External ID of the unit. */
				external_id?: boolean | string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Creates multiple Units (maximum of 100) via a single request.
		 *
		 * @param units Array of units, e.g. [{ name: "Austin", above_ids: [109], external_id: "AUSTIN.TX" }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created units.
		 */
		createBulkUnits(units: any[]): Promise<any>;
		/**
		 * Creates multiple Units (maximum of 100) via a single request.
		 *
		 * @param units Array of units, e.g. [{ name: "Austin", above_ids: [109], external_id: "AUSTIN.TX" }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created units.
		 */
		createBulkUnits(units: any[], callback: Callback): void;

		/**
		 * Changes the name, external ID, and/or the above units of a Unit.
		 *
		 * @param unitId The ID of the unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		editUnit(
			unitId: number | string,
			options:
				| {
						/** Sets whether the unitId given is the external ID of the Unit. */
						external_id?: boolean;
						/** Sets whether the unitId given is the current title of the Unit. */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Name of the unit. */
				name: string;
				/** Above Unit IDs. */
				above_ids: any[];
				/** The new external ID value. */
				newExternalId?: number | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Changes the name, external ID, and/or the above units of a Unit.
		 *
		 * @param unitId The ID of the unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		editUnit(
			unitId: number | string,
			options:
				| {
						/** Sets whether the unitId given is the external ID of the Unit. */
						external_id?: boolean;
						/** Sets whether the unitId given is the current title of the Unit. */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Name of the unit. */
				name: string;
				/** Above Unit IDs. */
				above_ids: any[];
				/** The new external ID value. */
				newExternalId?: number | string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Deletes a specific Unit.
		 *
		 * @param unitId The ID of the unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteUnit(
			unitId: number | string,
			options?: {
				/** Sets whether the unitId given is the current title of the Unit. */
				title?: boolean;
				/** Sets whether the unitId given is the external ID of the Unit. */
				external_id?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Deletes a specific Unit.
		 *
		 * @param unitId The ID of the unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteUnit(
			unitId: number | string,
			options:
				| {
						/** Sets whether the unitId given is the current title of the Unit. */
						title?: boolean;
						/** Sets whether the unitId given is the external ID of the Unit. */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Archives a Unit.
		 *
		 * @param unitId The ID of the unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		archiveUnit(
			unitId: number | string,
			options?: {
				/** Sets whether the unitId given is the external ID of the Unit. */
				external_id?: boolean;
				/** Sets whether the unitId given is the current title of the Unit. */
				title?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Archives a Unit.
		 *
		 * @param unitId The ID of the unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		archiveUnit(
			unitId: number | string,
			options:
				| {
						/** Sets whether the unitId given is the external ID of the Unit. */
						external_id?: boolean;
						/** Sets whether the unitId given is the current title of the Unit. */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Unarchives a Unit.
		 *
		 * @param unitId The ID of the unit, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unarchiveUnit(
			unitId: number | string,
			options?: {
				/** Sets whether the unitId given is the current title of the Unit. */
				title?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Unarchives a Unit.
		 *
		 * @param unitId The ID of the unit, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unarchiveUnit(
			unitId: number | string,
			options:
				| {
						/** Sets whether the unitId given is the current title of the Unit. */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Deletes a specific Archived Unit.
		 *
		 * @param unitId The ID of the archived unit, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteArchivedUnit(
			unitId: number | string,
			options?: {
				/** Sets whether the unitId given is the current title of the Unit. */
				title?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Deletes a specific Archived Unit.
		 *
		 * @param unitId The ID of the archived unit, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteArchivedUnit(
			unitId: number | string,
			options:
				| {
						/** Sets whether the unitId given is the current title of the Unit. */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of Archived Units of your Academy.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of archived units.
		 */
		listArchivedUnits(options?: {
			/** Search by Unit title. */
			search?: string;
			/** Filter by Above Unit title. */
			search_above?: string;
			/** Filter Units by an Above Unit ID. */
			above_id?: number | string;
			/** List's starting position. */
			start?: number;
			/** Number of Units to return per page, up to a maximum of 10,000. Defaults to 100. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of Archived Units of your Academy.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of archived units.
		 */
		listArchivedUnits(
			options:
				| {
						/** Search by Unit title. */
						search?: string;
						/** Filter by Above Unit title. */
						search_above?: string;
						/** Filter Units by an Above Unit ID. */
						above_id?: number | string;
						/** List's starting position. */
						start?: number;
						/** Number of Units to return per page, up to a maximum of 10,000. Defaults to 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;
	}

	interface AbovesModule {
		/**
		 * Get the details of an above unit like name, external id, type and parent information.
		 *
		 * @param aboveId The ID of the above unit, or its external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the above unit.
		 */
		getAboveUnitDetails(
			aboveId: number | string,
			options?: {
				/** Sets whether the ID given is the external ID of the Above Unit. By default, the value is "false". */
				external_id?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Get the details of an above unit like name, external id, type and parent information.
		 *
		 * @param aboveId The ID of the above unit, or its external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the above unit.
		 */
		getAboveUnitDetails(
			aboveId: number | string,
			options:
				| {
						/** Sets whether the ID given is the external ID of the Above Unit. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of Above Units (max. 100/request) of your Academy.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of above units.
		 */
		listAboveUnits(options?: {
			/** Filter Above Units by Type ID. */
			type_id?: number | string;
			/** Search by Above Unit title. */
			search?: string;
			/** Starting position. */
			start?: number;
			/** Number of Above Units to return per request. Defaults to 100. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of Above Units (max. 100/request) of your Academy.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of above units.
		 */
		listAboveUnits(
			options:
				| {
						/** Filter Above Units by Type ID. */
						type_id?: number | string;
						/** Search by Above Unit title. */
						search?: string;
						/** Starting position. */
						start?: number;
						/** Number of Above Units to return per request. Defaults to 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Creates a new Above Unit and connects it to a Type. You can connect the above unit to a parent above unit by adding a parent_id value.
		 *
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created above unit.
		 */
		createAboveUnit(requestObject: {
			/** Required, name of the above unit. */
			name: string;
			/** Required, Type ID. */
			type_id: number | string;
			/** External ID of the above unit. */
			external_id?: boolean | string;
			/** ID of the parent above unit. */
			parent_id?: number | string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Creates a new Above Unit and connects it to a Type. You can connect the above unit to a parent above unit by adding a parent_id value.
		 *
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created above unit.
		 */
		createAboveUnit(
			requestObject: {
				/** Required, name of the above unit. */
				name: string;
				/** Required, Type ID. */
				type_id: number | string;
				/** External ID of the above unit. */
				external_id?: boolean | string;
				/** ID of the parent above unit. */
				parent_id?: number | string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Creates multiple Above Units (maximum of 100) via a single request.
		 *
		 * @param aboveUnits Array of above units, e.g. [{ name: "Greece", type_id: 6, external_id: "GR", parent_id: 4 }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created above units.
		 */
		createBulkAboveUnits(aboveUnits: any[]): Promise<any>;
		/**
		 * Creates multiple Above Units (maximum of 100) via a single request.
		 *
		 * @param aboveUnits Array of above units, e.g. [{ name: "Greece", type_id: 6, external_id: "GR", parent_id: 4 }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created above units.
		 */
		createBulkAboveUnits(aboveUnits: any[], callback: Callback): void;

		/**
		 * Changes the name, external ID, and/or the type of an Above Unit. You can connect or change the above unit's parent by adding a parent_id value.
		 *
		 * @param aboveId The ID of the above unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editAboveUnit(
			aboveId: number | string,
			options:
				| {
						/** Sets whether the aboveId given is the current title of the Above Unit. */
						title?: boolean;
						/** Sets whether the aboveId given is the external ID of the Above Unit. */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Name of the above unit. */
				name: string;
				/** Type ID. */
				type_id: number | string;
				/** The new external ID value. */
				newExternalId?: number | string;
				/** ID of the parent above unit. */
				parent_id?: number | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Changes the name, external ID, and/or the type of an Above Unit. You can connect or change the above unit's parent by adding a parent_id value.
		 *
		 * @param aboveId The ID of the above unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editAboveUnit(
			aboveId: number | string,
			options:
				| {
						/** Sets whether the aboveId given is the current title of the Above Unit. */
						title?: boolean;
						/** Sets whether the aboveId given is the external ID of the Above Unit. */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Name of the above unit. */
				name: string;
				/** Type ID. */
				type_id: number | string;
				/** The new external ID value. */
				newExternalId?: number | string;
				/** ID of the parent above unit. */
				parent_id?: number | string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Deletes a specific Above Unit.
		 *
		 * @param aboveId The ID of the above unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteAboveUnit(
			aboveId: number | string,
			options?: {
				/** Sets whether the aboveId given is the current title of the Above Unit. */
				title?: boolean;
				/** Sets whether the aboveId given is the external ID of the Above Unit. */
				external_id?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Deletes a specific Above Unit.
		 *
		 * @param aboveId The ID of the above unit, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteAboveUnit(
			aboveId: number | string,
			options:
				| {
						/** Sets whether the aboveId given is the current title of the Above Unit. */
						title?: boolean;
						/** Sets whether the aboveId given is the external ID of the Above Unit. */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;
	}

	interface JobsModule {
		/**
		 * Creates a new job. You can also use external_id.
		 *
		 * @param jobDetails Details of the job to be created.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the created job.
		 */
		createJob(jobDetails: {
			/** Required, name of the job. */
			name: string;
			/** Report ID of the job. */
			report_id?: number | string;
			/** External ID of the job. */
			external_id?: boolean | string;
			/** Description of the job. */
			description?: string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Creates a new job. You can also use external_id.
		 *
		 * @param jobDetails Details of the job to be created.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the created job.
		 */
		createJob(
			jobDetails: {
				/** Required, name of the job. */
				name: string;
				/** Report ID of the job. */
				report_id?: number | string;
				/** External ID of the job. */
				external_id?: boolean | string;
				/** Description of the job. */
				description?: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Creates multiple academy jobs via a single request.
		 *
		 * @param jobs Array of jobs, e.g. [{ name: "API Developer", report_id: 4945, external_id: "api", description: "..." }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created jobs.
		 */
		createBulkJobs(jobs: any[]): Promise<any>;
		/**
		 * Creates multiple academy jobs via a single request.
		 *
		 * @param jobs Array of jobs, e.g. [{ name: "API Developer", report_id: 4945, external_id: "api", description: "..." }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created jobs.
		 */
		createBulkJobs(jobs: any[], callback: Callback): void;

		/**
		 * Changes the name, report ID and/or description of a job.
		 *
		 * @param jobId The ID of the job, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param requestObj Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		editJob(
			jobId: number | string,
			options:
				| {
						/** Sets whether the jobId given is the external ID of the Job. By default, the value is "false". */
						external_id?: boolean;
						/** Sets whether the jobId given is the current title of the Job. By default, the value is "false". */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObj: {
				/** New name for the job. */
				name: string;
				/** New report ID for the job. */
				report_id?: number | string;
				/** External ID for the job. */
				external_id?: boolean | string;
				/** New description for the job. */
				description?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Changes the name, report ID and/or description of a job.
		 *
		 * @param jobId The ID of the job, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param requestObj Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		editJob(
			jobId: number | string,
			options:
				| {
						/** Sets whether the jobId given is the external ID of the Job. By default, the value is "false". */
						external_id?: boolean;
						/** Sets whether the jobId given is the current title of the Job. By default, the value is "false". */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObj: {
				/** New name for the job. */
				name: string;
				/** New report ID for the job. */
				report_id?: number | string;
				/** External ID for the job. */
				external_id?: boolean | string;
				/** New description for the job. */
				description?: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Edits multiple academy jobs (maximum of 200) via a single request. You can change the name and/or description of each job.
		 *
		 * @param options Optional parameters.
		 * @param jobs Array of jobs, e.g. [{ jobId: 876786, name: "API Evangelist", description: "..." }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editBulkJobs(
			options:
				| {
						/** Sets whether the jobId values in the request are external IDs. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			jobs: any[],
		): Promise<any>;
		/**
		 * Edits multiple academy jobs (maximum of 200) via a single request. You can change the name and/or description of each job.
		 *
		 * @param options Optional parameters.
		 * @param jobs Array of jobs, e.g. [{ jobId: 876786, name: "API Evangelist", description: "..." }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editBulkJobs(
			options:
				| {
						/** Sets whether the jobId values in the request are external IDs. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			jobs: any[],
			callback: Callback,
		): void;

		/**
		 * Deletes a specified job. It also removes the job from all assigned users.
		 *
		 * @param jobId The ID of the job, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteJob(
			jobId: number | string,
			options?: {
				/** Sets whether the jobId given is the external ID of the Job. */
				external_id?: boolean;
				/** Sets whether the jobId given is the current title of the Job. */
				title?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Deletes a specified job. It also removes the job from all assigned users.
		 *
		 * @param jobId The ID of the job, its external ID, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteJob(
			jobId: number | string,
			options:
				| {
						/** Sets whether the jobId given is the external ID of the Job. */
						external_id?: boolean;
						/** Sets whether the jobId given is the current title of the Job. */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list with all jobs of your Academy.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of jobs.
		 */
		listJobs(options?: {
			/** Search by Job title. */
			search?: string;
			/** Starting position. */
			start?: number;
			/** Max items returned per request. Default is 100. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list with all jobs of your Academy.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of jobs.
		 */
		listJobs(
			options:
				| {
						/** Search by Job title. */
						search?: string;
						/** Starting position. */
						start?: number;
						/** Max items returned per request. Default is 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;
	}

	interface TypesModule {
		/**
		 * Creates a new Type.
		 *
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created type.
		 */
		createType(requestObject: {
			/** Required, name of the type. */
			name: string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Creates a new Type.
		 *
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created type.
		 */
		createType(
			requestObject: {
				/** Required, name of the type. */
				name: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Creates multiple Types via a single request.
		 *
		 * @param types Array of types, e.g. [{ name: "Region" }, { name: "Contract" }]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created types.
		 */
		createBulkTypes(types: any[]): Promise<any>;
		/**
		 * Creates multiple Types via a single request.
		 *
		 * @param types Array of types, e.g. [{ name: "Region" }, { name: "Contract" }]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created types.
		 */
		createBulkTypes(types: any[], callback: Callback): void;

		/**
		 * Changes the name of a Type.
		 *
		 * @param typeId The ID of the type.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		editType(
			typeId: number | string,
			requestObject: {
				/** Required, new name of the type. */
				name: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Changes the name of a Type.
		 *
		 * @param typeId The ID of the type.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		editType(
			typeId: number | string,
			requestObject: {
				/** Required, new name of the type. */
				name: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Deletes a specified type.
		 *
		 * @param typeId The ID of the type.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteType(typeId: number | string): Promise<any>;
		/**
		 * Deletes a specified type.
		 *
		 * @param typeId The ID of the type.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteType(typeId: number | string, callback: Callback): void;

		/**
		 * Returns a list of all Types of your Academy.
		 *
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of types.
		 */
		listTypes(): Promise<any>;
		/**
		 * Returns a list of all Types of your Academy.
		 *
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of types.
		 */
		listTypes(callback: Callback): void;
	}

	interface DashboardModule {
		/**
		 * Returns a list of current users in your organization with a summary of their training performance.
		 * Can be called as getUsers(role, options, callback) or getUsers(options, callback) with options.role.
		 *
		 * @param role Users' role
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of users with training performance summary
		 */
		getUsers(
			role?: string,
			options?: {
				/** Users' role, when role is not passed as the first argument */
				role?: string;
				/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
				external_id?: boolean | string;
				/** Above Unit's ID */
				aboveId?: number | string;
				/** Unit's ID */
				unitId?: number | string;
				/** Job's ID */
				jobId?: number | string;
				/** Search text */
				search?: string;
				/** List's starting position */
				start?: number;
				/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
				limit?: number;
				/** Sorting criteria */
				sort?: string;
				/** Descending or ascending order */
				order?: string;
				/** Sub-resources to include: "customFields", "orgStructure", "preferredName". Defaults to all. */
				includeResources?: string | any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of current users in your organization with a summary of their training performance.
		 * Can be called as getUsers(role, options, callback) or getUsers(options, callback) with options.role.
		 *
		 * @param role Users' role
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of users with training performance summary
		 */
		getUsers(
			role: string | undefined,
			options:
				| {
						/** Users' role, when role is not passed as the first argument */
						role?: string;
						/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
						external_id?: boolean | string;
						/** Above Unit's ID */
						aboveId?: number | string;
						/** Unit's ID */
						unitId?: number | string;
						/** Job's ID */
						jobId?: number | string;
						/** Search text */
						search?: string;
						/** List's starting position */
						start?: number;
						/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
						limit?: number;
						/** Sorting criteria */
						sort?: string;
						/** Descending or ascending order */
						order?: string;
						/** Sub-resources to include: "customFields", "orgStructure", "preferredName". Defaults to all. */
						includeResources?: string | any[];
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;
		/** Same as getUsers(options.role, options). */
		getUsers(options: { role?: string; [key: string]: any }): Promise<any>;
		/** Same as getUsers(options.role, options, callback). */
		getUsers(
			options: { role?: string; [key: string]: any },
			callback: Callback,
		): void;

		/**
		 * Returns a list of all courses a user is enrolled in with a summary of their total training and training information by course.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses for the user
		 */
		getUserCourses(
			userid: number | string,
			options?: {
				/** Academy category ID */
				category_id?: number | string;
				/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
				external_id?: boolean | string;
				/** Sets whether the courses are dropped out by the user */
				dropped_out?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of all courses a user is enrolled in with a summary of their total training and training information by course.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses for the user
		 */
		getUserCourses(
			userid: number | string,
			options:
				| {
						/** Academy category ID */
						category_id?: number | string;
						/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
						external_id?: boolean | string;
						/** Sets whether the courses are dropped out by the user */
						dropped_out?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all curriculums a user is enrolled in with a summary of their total training and training information by curriculum.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of curriculums for the user
		 */
		getUserCurriculums(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
				external_id?: boolean | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of all curriculums a user is enrolled in with a summary of their total training and training information by curriculum.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of curriculums for the user
		 */
		getUserCurriculums(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Misspelled. Use getUserCurriculums instead.
		 */
		getUserCuriculums(userid?: any, options?: any): Promise<any>;
		/**
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given.
		 * @deprecated Misspelled. Use getUserCurriculums instead.
		 */
		getUserCuriculums(
			userid: any | undefined,
			options: any | undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all exams a user has taken with information about their performance on each exam.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of exams for the user
		 */
		getUserExams(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
				external_id?: boolean | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of all exams a user has taken with information about their performance on each exam.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of exams for the user
		 */
		getUserExams(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all on the job trainings a user has taken, along with information about their performance on each training.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of on the job trainings for the user
		 */
		getUserOJTS(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
				external_id?: boolean | string;
				/** Defines the offset of the on the job trainings listing. */
				start?: number;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of all on the job trainings a user has taken, along with information about their performance on each training.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of on the job trainings for the user
		 */
		getUserOJTS(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
						external_id?: boolean | string;
						/** Defines the offset of the on the job trainings listing. */
						start?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Retrieves the dashboard summary information for a specific user.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the dashboard summary information for the user
		 */
		getUserSummary(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
				external_id?: boolean | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Retrieves the dashboard summary information for a specific user.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the dashboard summary information for the user
		 */
		getUserSummary(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Retrieves the manager dashboard information for a specific user.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the manager dashboard information for the user
		 */
		getUserManagerDashboard(
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
				external_id?: boolean | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Retrieves the manager dashboard information for a specific user.
		 *
		 * @param userid User ID
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the manager dashboard information for the user
		 */
		getUserManagerDashboard(
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external ID of the User. By default, the value is "false". */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Retrieves a list of all courses with their title, short description, and image.
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses
		 */
		getCourses(options?: {
			/** Search text */
			search?: string;
			/** List's starting position */
			start?: number;
			/** Number of courses to return per request, up to a maximum of 1,000. Defaults to 100. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Retrieves a list of all courses with their title, short description, and image.
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses
		 */
		getCourses(
			options:
				| {
						/** Search text */
						search?: string;
						/** List's starting position */
						start?: number;
						/** Number of courses to return per request, up to a maximum of 1,000. Defaults to 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Retrieves a list of enrolled users in a course with a summary of information for every user.
		 *
		 * @param courseid Course ID
		 * @param options Optional Parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users
		 */
		getUsersEnrolledinCourse(
			courseid: number | string,
			options?: {
				/** Users' role. Defaulted to employee */
				role?: string;
				/** Above Unit's ID */
				aboveId?: number | string;
				/** Unit's ID */
				unitId?: number | string;
				/** Job's ID */
				jobId?: number | string;
				/** Search text */
				search?: string;
				/** List's starting position */
				start?: number;
				/** Number of users to return per request, up to a maximum of 1,000. Default to 100 */
				limit?: number;
				/** Sorting criteria */
				sort?: string;
				/** Descending or ascending order */
				order?: string;
				/** Sub-resources to include: "customFields", "orgStructure", "preferredName". Defaults to all. */
				includeResources?: string | any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Retrieves a list of enrolled users in a course with a summary of information for every user.
		 *
		 * @param courseid Course ID
		 * @param options Optional Parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users
		 */
		getUsersEnrolledinCourse(
			courseid: number | string,
			options:
				| {
						/** Users' role. Defaulted to employee */
						role?: string;
						/** Above Unit's ID */
						aboveId?: number | string;
						/** Unit's ID */
						unitId?: number | string;
						/** Job's ID */
						jobId?: number | string;
						/** Search text */
						search?: string;
						/** List's starting position */
						start?: number;
						/** Number of users to return per request, up to a maximum of 1,000. Default to 100 */
						limit?: number;
						/** Sorting criteria */
						sort?: string;
						/** Descending or ascending order */
						order?: string;
						/** Sub-resources to include: "customFields", "orgStructure", "preferredName". Defaults to all. */
						includeResources?: string | any[];
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Retrieves detailed information about a user's progress on a course, including progress, time spent, attempts, and exam scores for each lecture and exam.
		 *
		 * @param courseid Course ID
		 * @param userid User ID
		 * @param options Optional Parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the detailed course progress information
		 */
		getUsersDetailedCourseProgress(
			courseid: number | string,
			userid: number | string,
			options?: {
				/** Sets whether the ID given is the external ID of the User. By default, the value is "false" */
				external_id?: boolean | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Retrieves detailed information about a user's progress on a course, including progress, time spent, attempts, and exam scores for each lecture and exam.
		 *
		 * @param courseid Course ID
		 * @param userid User ID
		 * @param options Optional Parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the detailed course progress information
		 */
		getUsersDetailedCourseProgress(
			courseid: number | string,
			userid: number | string,
			options:
				| {
						/** Sets whether the ID given is the external ID of the User. By default, the value is "false" */
						external_id?: boolean | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Get a list of curriculums.
		 *
		 * @param options Optional paramters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the detailed course progress information
		 */
		getListofCurriculums(options?: {
			/** User's role. Defaulted to employee */
			role?: string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Get a list of curriculums.
		 *
		 * @param options Optional paramters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the detailed course progress information
		 */
		getListofCurriculums(
			options:
				| {
						/** User's role. Defaulted to employee */
						role?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of enrolled users in a curriculum with a summary of information for every user.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users with summary information.
		 */
		getEnrolledUsersInCurriculum(
			curriculumId: number | string,
			options?: {
				/** Users' role. */
				role?: string;
				/** Above Unit's ID. */
				aboveId?: number | string;
				/** Unit's ID. */
				unitId?: number | string;
				/** Job's ID. */
				jobId?: number | string;
				/** Search text. */
				search?: string;
				/** List's starting position. */
				start?: number;
				/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
				limit?: number;
				/** Sorting criteria. */
				sort?: string;
				/** Descending or ascending order. */
				order?: string;
				/** Sub-resources to include: "customFields", "orgStructure", "preferredName". Defaults to all. */
				includeResources?: string | any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of enrolled users in a curriculum with a summary of information for every user.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users with summary information.
		 */
		getEnrolledUsersInCurriculum(
			curriculumId: number | string,
			options:
				| {
						/** Users' role. */
						role?: string;
						/** Above Unit's ID. */
						aboveId?: number | string;
						/** Unit's ID. */
						unitId?: number | string;
						/** Job's ID. */
						jobId?: number | string;
						/** Search text. */
						search?: string;
						/** List's starting position. */
						start?: number;
						/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
						limit?: number;
						/** Sorting criteria. */
						sort?: string;
						/** Descending or ascending order. */
						order?: string;
						/** Sub-resources to include: "customFields", "orgStructure", "preferredName". Defaults to all. */
						includeResources?: string | any[];
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns detailed information about a user's progress on a curriculum for every single course of it.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param userId The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing detailed information about the user's progress on the curriculum.
		 */
		getUsersCurriculumProgress(
			curriculumId: number | string,
			userId: number | string,
			options?: {
				/** Sets whether the ID given is the external ID of the User. Defaults to "false". */
				external_id?: boolean | string;
				/** Sets whether the curricula are dropped out by the user. */
				dropped_out?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns detailed information about a user's progress on a curriculum for every single course of it.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param userId The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing detailed information about the user's progress on the curriculum.
		 */
		getUsersCurriculumProgress(
			curriculumId: number | string,
			userId: number | string,
			options:
				| {
						/** Sets whether the ID given is the external ID of the User. Defaults to "false". */
						external_id?: boolean | string;
						/** Sets whether the curricula are dropped out by the user. */
						dropped_out?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all exams with title, image, and publishing date.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of exams.
		 */
		getListofExams(options?: {
			/** Users' role. Defaulted to employee */
			role?: string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of all exams with title, image, and publishing date.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of exams.
		 */
		getListofExams(
			options:
				| {
						/** Users' role. Defaulted to employee */
						role?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all users for an exam with detailed information about every user's performance.
		 *
		 * @param examId The ID of the exam.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users with detailed information.
		 */
		getEnrolledUsersInExam(
			examId: number | string,
			options?: {
				/** Users' role. */
				role?: string;
				/** Above Unit's ID. */
				aboveId?: number | string;
				/** Unit's ID. */
				unitId?: number | string;
				/** Job's ID. */
				jobId?: number | string;
				/** Search text. */
				search?: string;
				/** List's starting position. */
				start?: number;
				/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
				limit?: number;
				/** Sorting criteria. */
				sort?: string;
				/** Descending or ascending order. */
				order?: string;
				/** Sub-resources to include: "customFields", "orgStructure", "preferredName". Defaults to all. */
				includeResources?: string | any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of all users for an exam with detailed information about every user's performance.
		 *
		 * @param examId The ID of the exam.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users with detailed information.
		 */
		getEnrolledUsersInExam(
			examId: number | string,
			options:
				| {
						/** Users' role. */
						role?: string;
						/** Above Unit's ID. */
						aboveId?: number | string;
						/** Unit's ID. */
						unitId?: number | string;
						/** Job's ID. */
						jobId?: number | string;
						/** Search text. */
						search?: string;
						/** List's starting position. */
						start?: number;
						/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
						limit?: number;
						/** Sorting criteria. */
						sort?: string;
						/** Descending or ascending order. */
						order?: string;
						/** Sub-resources to include: "customFields", "orgStructure", "preferredName". Defaults to all. */
						includeResources?: string | any[];
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;
	}

	interface CoursesModule {
		/**
		 * Retrieves a list of all courses with extended details.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses with extended details.
		 */
		getCourses(options?: {
			/** The ID of the user you want to retrieve their course list view. */
			userId?: number | string;
			/** The search term for filtering courses. When sent, skills and ids are ignored. */
			search?: string;
			/** The status of the courses. Available values: "active", "deleted", "archived". Default is "active". */
			status?: string;
			/** Skill IDs. Returns courses related to these skills. Sent to the API as a JSON array. */
			skills?: number[];
			/** Course IDs to filter by (up to 20). Sent to the API as a comma-separated list. */
			ids?: any[];
			/** When true, the values in ids are treated as course external IDs. */
			courseExternalId?: boolean;
			/** The starting position for pagination. Default is 0. */
			start?: number;
			/** The number of courses to return per request, up to a maximum of 100. Default is 100. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Retrieves a list of all courses with extended details.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses with extended details.
		 */
		getCourses(
			options:
				| {
						/** The ID of the user you want to retrieve their course list view. */
						userId?: number | string;
						/** The search term for filtering courses. When sent, skills and ids are ignored. */
						search?: string;
						/** The status of the courses. Available values: "active", "deleted", "archived". Default is "active". */
						status?: string;
						/** Skill IDs. Returns courses related to these skills. Sent to the API as a JSON array. */
						skills?: number[];
						/** Course IDs to filter by (up to 20). Sent to the API as a comma-separated list. */
						ids?: any[];
						/** When true, the values in ids are treated as course external IDs. */
						courseExternalId?: boolean;
						/** The starting position for pagination. Default is 0. */
						start?: number;
						/** The number of courses to return per request, up to a maximum of 100. Default is 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of courses enrolled and created by a specific user.
		 *
		 * @param userId The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses.
		 */
		getUserCourses(
			userId: number | string,
			options?: {
				/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
				external_id?: boolean | string;
				/** Role of the user. Available values are: "student", "professor", and "dropped_out". */
				role?: string;
				/** Course status. Available values are: "active" and "archived". */
				status?: string;
				/** Search courses by term. */
				search?: string;
				/** true returns only courses the user is enrolled in as a learner, false only courses they are not. Omit for both. */
				enrolled?: boolean;
				/** Course Category ID. */
				category_id?: number | string;
				/** Filter courses by language. See API documentation for available values. */
				language?: string;
				/** Starting position. */
				start?: number;
				/** Maximum size of retrieved courses. */
				limit?: number;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of courses enrolled and created by a specific user.
		 *
		 * @param userId The ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses.
		 */
		getUserCourses(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean | string;
						/** Role of the user. Available values are: "student", "professor", and "dropped_out". */
						role?: string;
						/** Course status. Available values are: "active" and "archived". */
						status?: string;
						/** Search courses by term. */
						search?: string;
						/** true returns only courses the user is enrolled in as a learner, false only courses they are not. Omit for both. */
						enrolled?: boolean;
						/** Course Category ID. */
						category_id?: number | string;
						/** Filter courses by language. See API documentation for available values. */
						language?: string;
						/** Starting position. */
						start?: number;
						/** Maximum size of retrieved courses. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of course categories for a specific user.
		 *
		 * @param options Parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of course categories.
		 */
		getUserCourseCategories(options?: {
			/** Required, the ID of the user. */
			userId?: number | string;
			/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
			external_id?: boolean | string;
			/** Role of the user. Available values are: "student" and "professor". */
			role?: string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of course categories for a specific user.
		 *
		 * @param options Parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of course categories.
		 */
		getUserCourseCategories(
			options:
				| {
						/** Required, the ID of the user. */
						userId?: number | string;
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean | string;
						/** Role of the user. Available values are: "student" and "professor". */
						role?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns extended details of a specific course.
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the course.
		 */
		getCourseDetails(
			courseId: number | string,
			options?: {
				/** The ID of the user you want to retrieve their course details. */
				userId?: number | string;
				/** Course status. Available values are: "active", "deleted", "archived". Default is "active". */
				status?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns extended details of a specific course.
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the details of the course.
		 */
		getCourseDetails(
			courseId: number | string,
			options:
				| {
						/** The ID of the user you want to retrieve their course details. */
						userId?: number | string;
						/** Course status. Available values are: "active", "deleted", "archived". Default is "active". */
						status?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of enrolled users in a course with their enrolled date, progress percentage, and time spent.
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users.
		 */
		getCourseEnrolledUsers(
			courseId: number | string,
			options?: {
				/** Starting position. */
				start?: number;
				/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
				limit?: number;
				/** Return only users that have completed the course. Only sent when true. */
				onlyCompleted?: boolean;
				/** Return only users that completed the course after this date (YYYY-MM-DD). Needs onlyCompleted. */
				completionStartDate?: string;
				/** Return only users that completed the course before this date (YYYY-MM-DD). Needs onlyCompleted. */
				completionEndDate?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of enrolled users in a course with their enrolled date, progress percentage, and time spent.
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users.
		 */
		getCourseEnrolledUsers(
			courseId: number | string,
			options:
				| {
						/** Starting position. */
						start?: number;
						/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
						limit?: number;
						/** Return only users that have completed the course. Only sent when true. */
						onlyCompleted?: boolean;
						/** Return only users that completed the course after this date (YYYY-MM-DD). Needs onlyCompleted. */
						completionStartDate?: string;
						/** Return only users that completed the course before this date (YYYY-MM-DD). Needs onlyCompleted. */
						completionEndDate?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of lectures in a course. You can retrieve a user's progress percentage, time spent, and number of views for each lecture by his/her Schoox ID.
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of lectures.
		 */
		getCourseLectures(
			courseId: number | string,
			options?: {
				/** The ID of the user you want to retrieve their course details. */
				userId?: number | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of lectures in a course. You can retrieve a user's progress percentage, time spent, and number of views for each lecture by his/her Schoox ID.
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of lectures.
		 */
		getCourseLectures(
			courseId: number | string,
			options:
				| {
						/** The ID of the user you want to retrieve their course details. */
						userId?: number | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of exams in a course. You can retrieve the date of his/her last attempt, total score and points, as well as the passing or failure status for each exam by his/her Schoox ID.
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of exams.
		 */
		getCourseExams(
			courseId: number | string,
			options?: {
				/** The ID of the user you want to retrieve their course details. */
				userId?: number | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of exams in a course. You can retrieve the date of his/her last attempt, total score and points, as well as the passing or failure status for each exam by his/her Schoox ID.
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of exams.
		 */
		getCourseExams(
			courseId: number | string,
			options:
				| {
						/** The ID of the user you want to retrieve their course details. */
						userId?: number | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of generated coupons for a specific course.
		 *
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of coupons.
		 */
		getCourseCoupons(courseId: number | string): Promise<any>;
		/**
		 * Returns a list of generated coupons for a specific course.
		 *
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of coupons.
		 */
		getCourseCoupons(courseId: number | string, callback: Callback): void;

		/**
		 * Returns a list of a course's enrolled users for a specific coupon with each user's enrolled date, progress percentage, and time spent.
		 *
		 * @param courseId The ID of the course.
		 * @param couponId The ID of the coupon.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users.
		 */
		getCourseCouponEnrolledUsers(
			courseId: number | string,
			couponId: number | string,
		): Promise<any>;
		/**
		 * Returns a list of a course's enrolled users for a specific coupon with each user's enrolled date, progress percentage, and time spent.
		 *
		 * @param courseId The ID of the course.
		 * @param couponId The ID of the coupon.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users.
		 */
		getCourseCouponEnrolledUsers(
			courseId: number | string,
			couponId: number | string,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all invitations that have been sent for a particular course.
		 *
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of invitations.
		 */
		getCourseInvitations(courseId: number | string): Promise<any>;
		/**
		 * Returns a list of all invitations that have been sent for a particular course.
		 *
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of invitations.
		 */
		getCourseInvitations(courseId: number | string, callback: Callback): void;

		/**
		 * Returns a list of all metrics related to a course.
		 *
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of skills.
		 */
		getCourseSkills(courseId: number | string): Promise<any>;
		/**
		 * Returns a list of all metrics related to a course.
		 *
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of skills.
		 */
		getCourseSkills(courseId: number | string, callback: Callback): void;

		/**
		 * Marks a course as "completed by Admin". The user's course-progress will be updated,
		 * and several actions will be triggered such as awarding a course certificate, badge, and credits.
		 * Up to 10 user IDs can be sent per call.
		 *
		 * @param courseId The ID of the course.
		 * @param options Query parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		completeCourseByAdmin(
			courseId: number | string,
			options:
				| {
						/** Defines if the user IDs given are external or not. */
						externalIds?: boolean;
						/** Defines the date when the course is marked as completed by the Admin in YY-MM-DD date format. */
						completedAt?: string;
						/** When true, courseId is treated as the course external ID. */
						courseExternalId?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Array of user IDs (max 10). */
				users: any[];
				/** A custom certificate to be given for the completions made by this call, encoded in base64 and up to 5MB. */
				certificatePdfBase64?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Marks a course as "completed by Admin". The user's course-progress will be updated,
		 * and several actions will be triggered such as awarding a course certificate, badge, and credits.
		 * Up to 10 user IDs can be sent per call.
		 *
		 * @param courseId The ID of the course.
		 * @param options Query parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		completeCourseByAdmin(
			courseId: number | string,
			options:
				| {
						/** Defines if the user IDs given are external or not. */
						externalIds?: boolean;
						/** Defines the date when the course is marked as completed by the Admin in YY-MM-DD date format. */
						completedAt?: string;
						/** When true, courseId is treated as the course external ID. */
						courseExternalId?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Array of user IDs (max 10). */
				users: any[];
				/** A custom certificate to be given for the completions made by this call, encoded in base64 and up to 5MB. */
				certificatePdfBase64?: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Issues a custom certificate for a specific course for a user.
		 * Can be called as (courseId, requestObject, callback) or (courseId, options, requestObject, callback).
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional query parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		issueCustomCertificate(
			courseId: number | string,
			options:
				| {
						/** When true, courseId is treated as the course external ID. */
						courseExternalId?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Array of user IDs. */
				users: any[];
				/** A custom certificate to be issued for the completions made by this call, encoded in base64 and up to 5MB. */
				certificatePdfBase64: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Issues a custom certificate for a specific course for a user.
		 * Can be called as (courseId, requestObject, callback) or (courseId, options, requestObject, callback).
		 *
		 * @param courseId The ID of the course.
		 * @param options Optional query parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		issueCustomCertificate(
			courseId: number | string,
			options:
				| {
						/** When true, courseId is treated as the course external ID. */
						courseExternalId?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Array of user IDs. */
				users: any[];
				/** A custom certificate to be issued for the completions made by this call, encoded in base64 and up to 5MB. */
				certificatePdfBase64: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;
		/** The 2.x form, without options. */
		issueCustomCertificate(
			courseId: number | string,
			requestObject: {
				users: number[];
				certificatePdfBase64: string;
				[key: string]: any;
			},
		): Promise<any>;
		/** The 2.x form, without options. */
		issueCustomCertificate(
			courseId: number | string,
			requestObject: {
				users: number[];
				certificatePdfBase64: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Obliges a set of users to retake a course.
		 *
		 * @param courseId The ID of the course.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		obligeToRetakeCourse(
			courseId: number | string,
			requestObject: {
				/** Required, array of user IDs. */
				users: any[];
				/** Due date, e.g. "29-10-2024". */
				due_date?: string;
				/** Message for the users obliged to retake the course. */
				message?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Obliges a set of users to retake a course.
		 *
		 * @param courseId The ID of the course.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		obligeToRetakeCourse(
			courseId: number | string,
			requestObject: {
				/** Required, array of user IDs. */
				users: any[];
				/** Due date, e.g. "29-10-2024". */
				due_date?: string;
				/** Message for the users obliged to retake the course. */
				message?: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Enrolls one or more users (max. 10/request) in a course on their behalf, as if each user had self-enrolled from the course page.
		 * Each user must be allowed to self-enroll. Users who are not are reported as "failed".
		 *
		 * @param courseId The ID of the course, or its external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		selfEnrollUsers(
			courseId: number | string,
			options:
				| {
						/** When true, the IDs in users are the users' external IDs. */
						externalIds?: boolean;
						/** When true, courseId is treated as the course external ID. */
						courseExternalId?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Enrolls one or more users (max. 10/request) in a course on their behalf, as if each user had self-enrolled from the course page.
		 * Each user must be allowed to self-enroll. Users who are not are reported as "failed".
		 *
		 * @param courseId The ID of the course, or its external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		selfEnrollUsers(
			courseId: number | string,
			options:
				| {
						/** When true, the IDs in users are the users' external IDs. */
						externalIds?: boolean;
						/** When true, courseId is treated as the course external ID. */
						courseExternalId?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Unenrolls one or more users (max. 10/request) from a course they are self-enrolled in, as if each user had unenrolled from the course page.
		 * Assigned enrollments cannot be removed this way.
		 *
		 * @param courseId The ID of the course, or its external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		selfUnenrollUsers(
			courseId: number | string,
			options:
				| {
						/** When true, the IDs in users are the users' external IDs. */
						externalIds?: boolean;
						/** When true, courseId is treated as the course external ID. */
						courseExternalId?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Unenrolls one or more users (max. 10/request) from a course they are self-enrolled in, as if each user had unenrolled from the course page.
		 * Assigned enrollments cannot be removed this way.
		 *
		 * @param courseId The ID of the course, or its external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		selfUnenrollUsers(
			courseId: number | string,
			options:
				| {
						/** When true, the IDs in users are the users' external IDs. */
						externalIds?: boolean;
						/** When true, courseId is treated as the course external ID. */
						courseExternalId?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;
	}

	interface CurriculumsModule {
		/**
		 * Returns a list of all Learning Paths (curriculums).
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of Learning Paths.
		 */
		listCurriculums(options?: {
			/** User's ID you want to retrieve their learning path list view. */
			userId?: number | string;
			/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
			external_id?: boolean;
			/** Learning Path status. Available values "active", "archived". Default is "active". */
			status?: string;
			/** Starting position. */
			start?: number;
			/** Max size of retrieved Learning Paths. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of all Learning Paths (curriculums).
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of Learning Paths.
		 */
		listCurriculums(
			options:
				| {
						/** User's ID you want to retrieve their learning path list view. */
						userId?: number | string;
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						/** Learning Path status. Available values "active", "archived". Default is "active". */
						status?: string;
						/** Starting position. */
						start?: number;
						/** Max size of retrieved Learning Paths. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all Learning Paths (curriculums) for a specific user.
		 *
		 * @param userId The Schoox ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of the user's Learning Paths.
		 */
		getUserCurriculums(
			userId: number | string,
			options?: {
				/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
				external_id?: boolean;
				/** Learning Path status. Available values "active", "archived". Default is "active". */
				status?: string;
				/** Starting position. */
				start?: number;
				/** Max size of retrieved Learning Paths. */
				limit?: number;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of all Learning Paths (curriculums) for a specific user.
		 *
		 * @param userId The Schoox ID of the user.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of the user's Learning Paths.
		 */
		getUserCurriculums(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the User. By default, the value is "false". */
						external_id?: boolean;
						/** Learning Path status. Available values "active", "archived". Default is "active". */
						status?: string;
						/** Starting position. */
						start?: number;
						/** Max size of retrieved Learning Paths. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;
		/** @deprecated The 2.x form. Use listCurriculums(options) instead. */
		getUserCurriculums(options: Record<string, any>): Promise<any>;
		/** @deprecated The 2.x form. Use listCurriculums(options, callback) instead. */
		getUserCurriculums(options: Record<string, any>, callback: Callback): void;

		/**
		 * Returns extended details of a specific curriculum. A user's progress percentage, time spent, and enrollment date can be retrieved by his/her Schoox ID.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the extended details of the curriculum.
		 */
		getCurriculumDetails(
			curriculumId: number | string,
			options?: {
				/** User's ID to retrieve his/her curriculum details. */
				userId?: number | string;
				/** When set to true, the call will return all courses regardless of language. By default, the value is "false". */
				anyLanguage?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns extended details of a specific curriculum. A user's progress percentage, time spent, and enrollment date can be retrieved by his/her Schoox ID.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the extended details of the curriculum.
		 */
		getCurriculumDetails(
			curriculumId: number | string,
			options:
				| {
						/** User's ID to retrieve his/her curriculum details. */
						userId?: number | string;
						/** When set to true, the call will return all courses regardless of language. By default, the value is "false". */
						anyLanguage?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of a curriculum's users with details.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of curriculum users with details. An empty array when there are none.
		 */
		getCurriculumStudents(
			curriculumId: number | string,
			options?: {
				/** Starting position. */
				start?: number;
				/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
				limit?: number;
				/** Return only users that have completed the curriculum. Only sent when true. */
				onlyCompleted?: boolean;
				/** Return only users that have completed the curriculum after the given start date (format: YYYY-MM-DD). Needs onlyCompleted. */
				completionStartDate?: string;
				/** Return only users that have completed the curriculum before the given end date (format: YYYY-MM-DD). Needs onlyCompleted. */
				completionEndDate?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of a curriculum's users with details.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of curriculum users with details. An empty array when there are none.
		 */
		getCurriculumStudents(
			curriculumId: number | string,
			options:
				| {
						/** Starting position. */
						start?: number;
						/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
						limit?: number;
						/** Return only users that have completed the curriculum. Only sent when true. */
						onlyCompleted?: boolean;
						/** Return only users that have completed the curriculum after the given start date (format: YYYY-MM-DD). Needs onlyCompleted. */
						completionStartDate?: string;
						/** Return only users that have completed the curriculum before the given end date (format: YYYY-MM-DD). Needs onlyCompleted. */
						completionEndDate?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Marks a curriculum as "completed by Admin" and triggers several actions, such as awarding a curriculum certificate, badge, credits, and updating user's curriculum progress if needed.
		 * You can send up to 10 user IDs per call.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param users Array of user IDs, or a request object.
		 * @param options Query parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of marking the curriculum as completed.
		 */
		completeCurriculumByAdmin(
			curriculumId: number | string,
			users:
				| {
						/** Array of user IDs (when passing a request object). */
						users: any[];
						/** A custom certificate PDF, encoded in base64, up to 5MB (when passing a request object). */
						certificatePdfBase64?: string;
						[key: string]: any;
				  }
				| any[],
			options?: {
				/** Defines if the user IDs are external or not. */
				externalIds?: boolean;
				/** The date when the curriculum is marked as completed by the Admin, in YY-MM-DD date format. */
				completedAt?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Marks a curriculum as "completed by Admin" and triggers several actions, such as awarding a curriculum certificate, badge, credits, and updating user's curriculum progress if needed.
		 * You can send up to 10 user IDs per call.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param users Array of user IDs, or a request object.
		 * @param options Query parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of marking the curriculum as completed.
		 */
		completeCurriculumByAdmin(
			curriculumId: number | string,
			users:
				| {
						/** Array of user IDs (when passing a request object). */
						users: any[];
						/** A custom certificate PDF, encoded in base64, up to 5MB (when passing a request object). */
						certificatePdfBase64?: string;
						[key: string]: any;
				  }
				| any[],
			options:
				| {
						/** Defines if the user IDs are external or not. */
						externalIds?: boolean;
						/** The date when the curriculum is marked as completed by the Admin, in YY-MM-DD date format. */
						completedAt?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns which Courses belong to which Learning Paths, one row per Learning Path and Course pair.
		 * Rows are ordered by curriculum_id, then course_id. Page until a response returns fewer than limit rows.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the Learning Path and Course pairs.
		 */
		listCurriculumCourses(options?: {
			/** Starting position, a row offset. Default 0. */
			start?: number;
			/** Number of pairs to return per request, up to a maximum of 1,000. Default 100. */
			limit?: number;
			/** Status of the Learning Paths. Available values "active", "archived". Default is "active". */
			status?: string;
			/** Return only the pairs of this Course. */
			courseId?: number | string;
			/** Return only the pairs of this Learning Path. */
			curriculumId?: number | string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns which Courses belong to which Learning Paths, one row per Learning Path and Course pair.
		 * Rows are ordered by curriculum_id, then course_id. Page until a response returns fewer than limit rows.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the Learning Path and Course pairs.
		 */
		listCurriculumCourses(
			options:
				| {
						/** Starting position, a row offset. Default 0. */
						start?: number;
						/** Number of pairs to return per request, up to a maximum of 1,000. Default 100. */
						limit?: number;
						/** Status of the Learning Paths. Available values "active", "archived". Default is "active". */
						status?: string;
						/** Return only the pairs of this Course. */
						courseId?: number | string;
						/** Return only the pairs of this Learning Path. */
						curriculumId?: number | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Obliges a set of users to retake a Learning Path. You can send up to 10 user IDs per call.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		obligeToRetakeCurriculum(
			curriculumId: number | string,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				/** Due date, e.g. "29-10-2024". */
				due_date?: string;
				/** Message for the users obliged to retake the Learning Path. */
				message?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Obliges a set of users to retake a Learning Path. You can send up to 10 user IDs per call.
		 *
		 * @param curriculumId The ID of the curriculum.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		obligeToRetakeCurriculum(
			curriculumId: number | string,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				/** Due date, e.g. "29-10-2024". */
				due_date?: string;
				/** Message for the users obliged to retake the Learning Path. */
				message?: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;
	}

	interface ExamsModule {
		/**
		 * Returns a list of all academy exams with extended details.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of exams with extended details.
		 */
		getAcademyExams(options?: {
			/** Starting position. */
			start?: number;
			/** Maximum size of retrieved exams. Defaults to 100. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of all academy exams with extended details.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of exams with extended details.
		 */
		getAcademyExams(
			options:
				| {
						/** Starting position. */
						start?: number;
						/** Maximum size of retrieved exams. Defaults to 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all users that are enrolled in an exam with their best performance statistics.
		 *
		 * @param examId The ID of the exam.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users with best performance statistics.
		 */
		getEnrolledUsersInExam(
			examId: number | string,
			options?: {
				/** Starting position. */
				start?: number;
				/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
				limit?: number;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of all users that are enrolled in an exam with their best performance statistics.
		 *
		 * @param examId The ID of the exam.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of enrolled users with best performance statistics.
		 */
		getEnrolledUsersInExam(
			examId: number | string,
			options:
				| {
						/** Starting position. */
						start?: number;
						/** Number of users to return per request, up to a maximum of 1,000. Defaults to 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns detailed performance statistics of an exam for a specific user.
		 *
		 * @param examId The ID of the exam.
		 * @param userId The ID of the user.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the detailed performance statistics of the exam for the user.
		 */
		getExamPerformanceForUser(
			examId: number | string,
			userId: number | string,
		): Promise<any>;
		/**
		 * Returns detailed performance statistics of an exam for a specific user.
		 *
		 * @param examId The ID of the exam.
		 * @param userId The ID of the user.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the detailed performance statistics of the exam for the user.
		 */
		getExamPerformanceForUser(
			examId: number | string,
			userId: number | string,
			callback: Callback,
		): void;
	}

	interface EventsModule {
		/**
		 * Builds the path for an event endpoint, or returns null when type is not "ilt" or "vc".
		 * function eventsUrl(type, path) {
		 * const eventType = typeof type === 'string' ? type.toLowerCase() : '';
		 * if (!EVENT_TYPES.includes(eventType)) {
		 * return null;
		 * }
		 * return `events/${eventType}${path || ''}`;
		 * }
		 * Calls back with an error for a bad event type. Deferred so the callback
		 * always runs after the method returns, the same as for a real request.
		 * function fail(type, callback) {
		 * const error = new Error(`Event type must be "ilt" or "vc", got "${type}".`);
		 * process.nextTick(callback, error, {});
		 * }
		 * module.exports = function (schoox) {
		 * return {
		 * //#region GET /events/:type
		 * Returns a list of Events for a specific date range, sorted by event ID.
		 *
		 * @param type Event type: "ilt" (In-Class Training) or "vc" (Virtual Classroom).
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of events.
		 */
		listEvents(
			type: EventType,
			options?: {
				/** Start date for the events. */
				dateStart?: string;
				/** End date for the events. */
				dateEnd?: string;
				/** Starting position. */
				start?: number;
				/** Number of Events to return per request, up to 100. Default 20. */
				limit?: number;
				/** "archived" or "canceled" returns those Events instead of active ones. */
				status?: string;
				/** Starting position, same as start. A start above 0 wins. */
				offset?: number;
				/** Returns Events whose title or description contains any of the words. */
				search?: string;
				/** Which date from and to filter on: "time_start", "time_end", "date_modified" or "date_created". */
				periodType?: string;
				/** Inclusive lower bound for periodType, in UTC, e.g. "2026-10-01". */
				from?: string;
				/** Inclusive upper bound for periodType, in UTC. */
				to?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Builds the path for an event endpoint, or returns null when type is not "ilt" or "vc".
		 * function eventsUrl(type, path) {
		 * const eventType = typeof type === 'string' ? type.toLowerCase() : '';
		 * if (!EVENT_TYPES.includes(eventType)) {
		 * return null;
		 * }
		 * return `events/${eventType}${path || ''}`;
		 * }
		 * Calls back with an error for a bad event type. Deferred so the callback
		 * always runs after the method returns, the same as for a real request.
		 * function fail(type, callback) {
		 * const error = new Error(`Event type must be "ilt" or "vc", got "${type}".`);
		 * process.nextTick(callback, error, {});
		 * }
		 * module.exports = function (schoox) {
		 * return {
		 * //#region GET /events/:type
		 * Returns a list of Events for a specific date range, sorted by event ID.
		 *
		 * @param type Event type: "ilt" (In-Class Training) or "vc" (Virtual Classroom).
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of events.
		 */
		listEvents(
			type: EventType,
			options:
				| {
						/** Start date for the events. */
						dateStart?: string;
						/** End date for the events. */
						dateEnd?: string;
						/** Starting position. */
						start?: number;
						/** Number of Events to return per request, up to 100. Default 20. */
						limit?: number;
						/** "archived" or "canceled" returns those Events instead of active ones. */
						status?: string;
						/** Starting position, same as start. A start above 0 wins. */
						offset?: number;
						/** Returns Events whose title or description contains any of the words. */
						search?: string;
						/** Which date from and to filter on: "time_start", "time_end", "date_modified" or "date_created". */
						periodType?: string;
						/** Inclusive lower bound for periodType, in UTC, e.g. "2026-10-01". */
						from?: string;
						/** Inclusive upper bound for periodType, in UTC. */
						to?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns the details of a specific Event.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the event details.
		 */
		getEventDetails(type: EventType, eventId: number | string): Promise<any>;
		/**
		 * Returns the details of a specific Event.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the event details.
		 */
		getEventDetails(
			type: EventType,
			eventId: number | string,
			callback: Callback,
		): void;

		/**
		 * Returns the bundled Offers of an Event. If the Event is not a Bundle, it returns only the main Event.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the main event.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the offers.
		 */
		listEventOffers(
			type: EventType,
			eventId: number | string,
			options?: {
				/** Starting position. */
				start?: number;
				/** Number of Offers to return per request, up to 100. Default 20. */
				limit?: number;
				/** Search string. */
				search?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns the bundled Offers of an Event. If the Event is not a Bundle, it returns only the main Event.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the main event.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the offers.
		 */
		listEventOffers(
			type: EventType,
			eventId: number | string,
			options:
				| {
						/** Starting position. */
						start?: number;
						/** Number of Offers to return per request, up to 100. Default 20. */
						limit?: number;
						/** Search string. */
						search?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of an Event's registrants and instructors.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing users and instructors.
		 */
		listEventUsers(
			type: EventType,
			eventId: number | string,
			options?: {
				/** Return only learners who completed the Event. Only sent when true. */
				onlyCompleted?: boolean;
				/** Starting position. */
				start?: number;
				/** Number of users to return per request, up to 100. Default 20. */
				limit?: number;
				/** Returns users whose first or last name contains the text (3 letters or more). */
				search?: string;
				/** Which date from and to filter on: "date_registered" or "date_enrolled". */
				periodType?: string;
				/** Inclusive lower bound for periodType, in UTC. */
				from?: string;
				/** Inclusive upper bound for periodType, in UTC. */
				to?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of an Event's registrants and instructors.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing users and instructors.
		 */
		listEventUsers(
			type: EventType,
			eventId: number | string,
			options:
				| {
						/** Return only learners who completed the Event. Only sent when true. */
						onlyCompleted?: boolean;
						/** Starting position. */
						start?: number;
						/** Number of users to return per request, up to 100. Default 20. */
						limit?: number;
						/** Returns users whose first or last name contains the text (3 letters or more). */
						search?: string;
						/** Which date from and to filter on: "date_registered" or "date_enrolled". */
						periodType?: string;
						/** Inclusive lower bound for periodType, in UTC. */
						from?: string;
						/** Inclusive upper bound for periodType, in UTC. */
						to?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns the attendance data of the Users of an Event.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the attendance data.
		 */
		listEventAttendance(
			type: EventType,
			eventId: number | string,
			options?: {
				/** Starting position. */
				start?: number;
				/** Number of users to return per request, up to 100. Default 20. */
				limit?: number;
				/** Filter users by their name. */
				search?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns the attendance data of the Users of an Event.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the attendance data.
		 */
		listEventAttendance(
			type: EventType,
			eventId: number | string,
			options:
				| {
						/** Starting position. */
						start?: number;
						/** Number of users to return per request, up to 100. Default 20. */
						limit?: number;
						/** Filter users by their name. */
						search?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Creates a new Event. See the Schoox API docs for the full request object.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created event.
		 */
		createEvent(
			type: EventType,
			requestObject: {
				/** Required, title of the event. */
				title: string;
				/** Required, description of the event. */
				description: string;
				/** Timezone offset. See content.listTimezones. */
				timeOffset: number;
				/** Timezone ID. Takes precedence over timeOffset. */
				timezoneId: number | string;
				/** Required, hours before the event that users can register. */
				registrationDeadline: number;
				/** Required, 1 for invitation-based, 2 for registration-based. */
				based: number;
				/** ilt only. Schedule, e.g. [{ date: "12/19/2022", from: { hours: 9, minutes: 0, meridian: "AM" }, to: {...} }] */
				days?: any[];
				/** vc only. Sessions, e.g. [{ date: "12/19/2022", from: {...}, to: {...} }] */
				sessions?: any[];
				/** Course to connect the event to. */
				courseId?: number | string;
				/** Learning Path to connect the event to. */
				curriculumId?: number | string;
				/** e.g. [{ id: 123, isPrimary: true }] */
				schooxInstructors?: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Creates a new Event. See the Schoox API docs for the full request object.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created event.
		 */
		createEvent(
			type: EventType,
			requestObject: {
				/** Required, title of the event. */
				title: string;
				/** Required, description of the event. */
				description: string;
				/** Timezone offset. See content.listTimezones. */
				timeOffset: number;
				/** Timezone ID. Takes precedence over timeOffset. */
				timezoneId: number | string;
				/** Required, hours before the event that users can register. */
				registrationDeadline: number;
				/** Required, 1 for invitation-based, 2 for registration-based. */
				based: number;
				/** ilt only. Schedule, e.g. [{ date: "12/19/2022", from: { hours: 9, minutes: 0, meridian: "AM" }, to: {...} }] */
				days?: any[];
				/** vc only. Sessions, e.g. [{ date: "12/19/2022", from: {...}, to: {...} }] */
				sessions?: any[];
				/** Course to connect the event to. */
				courseId?: number | string;
				/** Learning Path to connect the event to. */
				curriculumId?: number | string;
				/** e.g. [{ id: 123, isPrimary: true }] */
				schooxInstructors?: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Edits an existing Event. Takes the same request object as createEvent, except based, courseId and curriculumId cannot be changed.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param requestObject Request object schema. See createEvent.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editEvent(
			type: EventType,
			eventId: number | string,
			requestObject: Record<string, any>,
		): Promise<any>;
		/**
		 * Edits an existing Event. Takes the same request object as createEvent, except based, courseId and curriculumId cannot be changed.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param requestObject Request object schema. See createEvent.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editEvent(
			type: EventType,
			eventId: number | string,
			requestObject: Record<string, any>,
			callback: Callback,
		): void;

		/**
		 * Deletes an existing Event.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		deleteEvent(type: EventType, eventId: number | string): Promise<any>;
		/**
		 * Deletes an existing Event.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		deleteEvent(
			type: EventType,
			eventId: number | string,
			callback: Callback,
		): void;

		/**
		 * Converts an Event to an Offers Bundle and adds Offers as custom repetition dates. Only registration-based Events can be converted.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		convertEventToBundle(
			type: EventType,
			eventId: number | string,
			requestObject: {
				/** Required, "yes" (multiple offers), "no" (one offer) or "all" (must attend all). */
				canMulti: string;
				/** Only when canMulti is "yes". Users must re-attend every retakeEvery months. */
				mustRetake?: boolean;
				/** Only when mustRetake is true. Months between retakes. */
				retakeEvery?: number;
				/** Required, e.g. [{ date: "04/14/2022" }, { date: "04/15/2022" }] */
				customOffers: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Converts an Event to an Offers Bundle and adds Offers as custom repetition dates. Only registration-based Events can be converted.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		convertEventToBundle(
			type: EventType,
			eventId: number | string,
			requestObject: {
				/** Required, "yes" (multiple offers), "no" (one offer) or "all" (must attend all). */
				canMulti: string;
				/** Only when canMulti is "yes". Users must re-attend every retakeEvery months. */
				mustRetake?: boolean;
				/** Only when mustRetake is true. Months between retakes. */
				retakeEvery?: number;
				/** Required, e.g. [{ date: "04/14/2022" }, { date: "04/15/2022" }] */
				customOffers: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Adds more Offers (max. 60 per request, 6000 in total) to an Event that is already a Bundle.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		addEventOffers(
			type: EventType,
			eventId: number | string,
			requestObject: {
				/** Required, e.g. [{ date: "04/14/2022" }] */
				customOffers: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Adds more Offers (max. 60 per request, 6000 in total) to an Event that is already a Bundle.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		addEventOffers(
			type: EventType,
			eventId: number | string,
			requestObject: {
				/** Required, e.g. [{ date: "04/14/2022" }] */
				customOffers: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Registers up to 10 users in an Event on their behalf, as if each user had registered from the Event page.
		 * Users who are not eligible are reported as "failed". For a Bundle, use the ID of one of its Offers.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event or offer.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		selfRegisterUsers(
			type: EventType,
			eventId: number | string,
			options:
				| {
						/** When true, the IDs in users are the users' external IDs. */
						externalIds?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Registers up to 10 users in an Event on their behalf, as if each user had registered from the Event page.
		 * Users who are not eligible are reported as "failed". For a Bundle, use the ID of one of its Offers.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event or offer.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		selfRegisterUsers(
			type: EventType,
			eventId: number | string,
			options:
				| {
						/** When true, the IDs in users are the users' external IDs. */
						externalIds?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Cancels the registration of up to 10 users in an Event on their behalf. Only registrations the users made themselves can be cancelled.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event or offer.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		cancelEventRegistration(
			type: EventType,
			eventId: number | string,
			options:
				| {
						/** When true, the IDs in users are the users' external IDs. */
						externalIds?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Cancels the registration of up to 10 users in an Event on their behalf. Only registrations the users made themselves can be cancelled.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event or offer.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		cancelEventRegistration(
			type: EventType,
			eventId: number | string,
			options:
				| {
						/** When true, the IDs in users are the users' external IDs. */
						externalIds?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, array of user IDs (max. 10). */
				users: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Sets the attendance of up to 50 users in an Event. For a Bundle, use the ID of the Offer the users attended.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event or offer.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		markEventAttendance(
			type: EventType,
			eventId: number | string,
			requestObject: {
				/** Required, e.g. ilt: [{ userId: 123, status: "attended", timeSpentInMinutes: 90, score: 85 }] vc: [{ userId: 123, timeSpentInMinutes: 60 }] (0 marks the user absent). */
				users: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Sets the attendance of up to 50 users in an Event. For a Bundle, use the ID of the Offer the users attended.
		 *
		 * @param type Event type: "ilt" or "vc".
		 * @param eventId The ID of the event or offer.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result for each user.
		 */
		markEventAttendance(
			type: EventType,
			eventId: number | string,
			requestObject: {
				/** Required, e.g. ilt: [{ userId: 123, status: "attended", timeSpentInMinutes: 90, score: 85 }] vc: [{ userId: 123, timeSpentInMinutes: 60 }] (0 marks the user absent). */
				users: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;
	}

	interface SkillsModule {
		/**
		 * Returns a list of all custom and system academy skills.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of skills.
		 */
		listSkills(options?: {
			/** Filter the skills by metric type ID. */
			typeId?: number | string;
			/** Search term. */
			search?: string;
			/** Skill external ID. */
			external_id?: boolean | string;
			/** Starting position. */
			start?: number;
			/** Number of skills to return per request, up to a maximum of 100. Defaults to 100. */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of all custom and system academy skills.
		 *
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of skills.
		 */
		listSkills(
			options:
				| {
						/** Filter the skills by metric type ID. */
						typeId?: number | string;
						/** Search term. */
						search?: string;
						/** Skill external ID. */
						external_id?: boolean | string;
						/** Starting position. */
						start?: number;
						/** Number of skills to return per request, up to a maximum of 100. Defaults to 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all courses related to an active skill.
		 *
		 * @param skillId The ID of the skill.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses.
		 */
		getSkillCourses(
			skillId: number | string,
			options?: {
				/** Starting position. */
				start?: number;
				/** Number of courses to return per request, up to a maximum of 100. Defaults to 100. */
				limit?: number;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of all courses related to an active skill.
		 *
		 * @param skillId The ID of the skill.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of courses.
		 */
		getSkillCourses(
			skillId: number | string,
			options:
				| {
						/** Starting position. */
						start?: number;
						/** Number of courses to return per request, up to a maximum of 100. Defaults to 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of all jobs related to an active skill.
		 *
		 * @param skillId The ID of the skill.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of jobs.
		 */
		getSkillJobs(
			skillId: number | string,
			options?: {
				/** Starting position. */
				start?: number;
				/** Number of jobs to return per request, up to a maximum of 100. Defaults to 100. */
				limit?: number;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Returns a list of all jobs related to an active skill.
		 *
		 * @param skillId The ID of the skill.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of jobs.
		 */
		getSkillJobs(
			skillId: number | string,
			options:
				| {
						/** Starting position. */
						start?: number;
						/** Number of jobs to return per request, up to a maximum of 100. Defaults to 100. */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Retrieves details about a specific skill assessment.
		 *
		 * @param assessmentId The ID of the assessment.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the assessment details.
		 */
		getSkillAssessmentDetails(assessmentId: number | string): Promise<any>;
		/**
		 * Retrieves details about a specific skill assessment.
		 *
		 * @param assessmentId The ID of the assessment.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the assessment details.
		 */
		getSkillAssessmentDetails(
			assessmentId: number | string,
			callback: Callback,
		): void;

		/**
		 * Creates a new custom skill and adds it to the academy, or adds a system skill to the academy. Max 50 skills per request.
		 *
		 * @param requestObject A skill object, or an array of them.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created skills.
		 */
		createSkills(
			requestObject:
				| {
						/** Required, title of the skill. */
						title: string;
						/** External ID of the skill (up to 55 characters). */
						external_id: number | string;
						/** Whether this is a system skill. */
						isSystemSkill?: boolean;
						/** Skill type ID. */
						type_id?: number | string;
						/** Skill category ID. */
						category_id?: number | string;
						/** Description of the skill. */
						description?: string;
						[key: string]: any;
				  }
				| any[],
		): Promise<any>;
		/**
		 * Creates a new custom skill and adds it to the academy, or adds a system skill to the academy. Max 50 skills per request.
		 *
		 * @param requestObject A skill object, or an array of them.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the created skills.
		 */
		createSkills(
			requestObject:
				| {
						/** Required, title of the skill. */
						title: string;
						/** External ID of the skill (up to 55 characters). */
						external_id: number | string;
						/** Whether this is a system skill. */
						isSystemSkill?: boolean;
						/** Skill type ID. */
						type_id?: number | string;
						/** Skill category ID. */
						category_id?: number | string;
						/** Description of the skill. */
						description?: string;
						[key: string]: any;
				  }
				| any[],
			callback: Callback,
		): void;

		/**
		 * Groups skills.
		 *
		 * @param groupId The ID of the skills group.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		groupSkills(
			groupId: number | string,
			requestObject: {
				/** Required, name of the group. */
				name: string;
				/** Required, skill IDs. */
				skills: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Groups skills.
		 *
		 * @param groupId The ID of the skills group.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		groupSkills(
			groupId: number | string,
			requestObject: {
				/** Required, name of the group. */
				name: string;
				/** Required, skill IDs. */
				skills: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Edits a group of skills.
		 *
		 * @param groupId The ID of the skills group.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		editSkillsGroup(
			groupId: number | string,
			requestObject: {
				/** Required, name of the group. */
				name: string;
				/** Required, skill IDs. */
				skills: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Edits a group of skills.
		 *
		 * @param groupId The ID of the skills group.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		editSkillsGroup(
			groupId: number | string,
			requestObject: {
				/** Required, name of the group. */
				name: string;
				/** Required, skill IDs. */
				skills: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Deletes a group of skills of your academy, together with its skills assignments.
		 *
		 * @param groupId The ID of the skills group.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteSkillsGroup(groupId: number | string): Promise<any>;
		/**
		 * Deletes a group of skills of your academy, together with its skills assignments.
		 *
		 * @param groupId The ID of the skills group.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteSkillsGroup(groupId: number | string, callback: Callback): void;

		/**
		 * Edits a custom skill.
		 *
		 * @param skillId The ID of the skill, or its title.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editSkill(
			skillId: number | string,
			options:
				| {
						/** Sets whether the skillId given is the title of the skill. By default, the value is "false". */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, title of the skill. */
				title: string;
				/** Whether this is a system skill. */
				isSystemSkill?: boolean;
				/** Skill type ID. */
				type_id?: number | string;
				/** Skill category ID. */
				category_id?: number | string;
				/** Description of the skill. */
				description?: string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Edits a custom skill.
		 *
		 * @param skillId The ID of the skill, or its title.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		editSkill(
			skillId: number | string,
			options:
				| {
						/** Sets whether the skillId given is the title of the skill. By default, the value is "false". */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, title of the skill. */
				title: string;
				/** Whether this is a system skill. */
				isSystemSkill?: boolean;
				/** Skill type ID. */
				type_id?: number | string;
				/** Skill category ID. */
				category_id?: number | string;
				/** Description of the skill. */
				description?: string;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Deletes a skill.
		 *
		 * @param skillId The ID of the skill, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteSkill(
			skillId: number | string,
			options?: {
				/** Sets whether the skillId given is the title of the skill. By default, the value is "false". */
				title?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Deletes a skill.
		 *
		 * @param skillId The ID of the skill, or its title.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		deleteSkill(
			skillId: number | string,
			options:
				| {
						/** Sets whether the skillId given is the title of the skill. By default, the value is "false". */
						title?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Connects a skill to a job.
		 *
		 * @param skillId The ID of the skill.
		 * @param jobId The ID of the job, or its external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillToJob(
			skillId: number | string,
			jobId: number | string,
			options?: {
				/** Sets whether the jobId given is the external_id of the job. By default, the value is "false". */
				external_id?: boolean;
				[key: string]: any;
			},
			requestObject?: {
				/** Weight of the skill for the job. */
				weight?: number;
				/** Level ID. */
				levelId?: number | string;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Connects a skill to a job.
		 *
		 * @param skillId The ID of the skill.
		 * @param jobId The ID of the job, or its external ID.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillToJob(
			skillId: number | string,
			jobId: number | string,
			options:
				| {
						/** Sets whether the jobId given is the external_id of the job. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject:
				| {
						/** Weight of the skill for the job. */
						weight?: number;
						/** Level ID. */
						levelId?: number | string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Connects multiple skills to a job.
		 *
		 * @param jobId The ID of the job, or its external ID.
		 * @param options Optional parameters.
		 * @param requestObject A skill entry, or an array of them, e.g. [{ skillId: 1, weight: 20, levelId: 10 }]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillsToJob(
			jobId: number | string,
			options:
				| {
						/** Sets whether the jobId given is the external_id of the job. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: Record<string, any> | any[],
		): Promise<any>;
		/**
		 * Connects multiple skills to a job.
		 *
		 * @param jobId The ID of the job, or its external ID.
		 * @param options Optional parameters.
		 * @param requestObject A skill entry, or an array of them, e.g. [{ skillId: 1, weight: 20, levelId: 10 }]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillsToJob(
			jobId: number | string,
			options:
				| {
						/** Sets whether the jobId given is the external_id of the job. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: Record<string, any> | any[],
			callback: Callback,
		): void;

		/**
		 * Connects multiple skills to multiple jobs.
		 *
		 * @param options Optional parameters.
		 * @param requestObject e.g. [{ jobId: 1234, skills: [{ skillId: 1, weight: 100 }] }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		connectSkillsToJobs(
			options:
				| {
						/** Sets whether the jobId values given are external IDs. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: any[],
		): Promise<any>;
		/**
		 * Connects multiple skills to multiple jobs.
		 *
		 * @param options Optional parameters.
		 * @param requestObject e.g. [{ jobId: 1234, skills: [{ skillId: 1, weight: 100 }] }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the operation.
		 */
		connectSkillsToJobs(
			options:
				| {
						/** Sets whether the jobId values given are external IDs. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: any[],
			callback: Callback,
		): void;

		/**
		 * Returns job information with its associated skills.
		 *
		 * @param jobId The ID of the job.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the job and its skills.
		 */
		getJobSkills(jobId: number | string): Promise<any>;
		/**
		 * Returns job information with its associated skills.
		 *
		 * @param jobId The ID of the job.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the job and its skills.
		 */
		getJobSkills(jobId: number | string, callback: Callback): void;

		/**
		 * Creates the association between a specific skill and a user.
		 *
		 * @param skillId The ID of the skill.
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillToUser(
			skillId: number | string,
			userId: number | string,
			options?: {
				/** Sets whether the userId given is the external_id of the user. By default, the value is "false". */
				external_id?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Creates the association between a specific skill and a user.
		 *
		 * @param skillId The ID of the skill.
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillToUser(
			skillId: number | string,
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the user. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Creates the association between multiple skills and multiple users.
		 *
		 * @param options Optional parameters.
		 * @param requestObject e.g. [{ userId: 1234, skills: [{ skillId: 1, weight: 100 }] }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillsToUsers(
			options:
				| {
						/** Sets whether the userId values given are external IDs. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: any[],
		): Promise<any>;
		/**
		 * Creates the association between multiple skills and multiple users.
		 *
		 * @param options Optional parameters.
		 * @param requestObject e.g. [{ userId: 1234, skills: [{ skillId: 1, weight: 100 }] }, ...]
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillsToUsers(
			options:
				| {
						/** Sets whether the userId values given are external IDs. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			requestObject: any[],
			callback: Callback,
		): void;

		/**
		 * Retrieves all assessment details and the combined score for a specific skill achieved by a user.
		 *
		 * @param skillId The ID of the skill.
		 * @param userId The ID of the user.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the assessments.
		 */
		getUserSkillAssessments(
			skillId: number | string,
			userId: number | string,
		): Promise<any>;
		/**
		 * Retrieves all assessment details and the combined score for a specific skill achieved by a user.
		 *
		 * @param skillId The ID of the skill.
		 * @param userId The ID of the user.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the assessments.
		 */
		getUserSkillAssessments(
			skillId: number | string,
			userId: number | string,
			callback: Callback,
		): void;

		/**
		 * Deletes the association between a specific skill and a user.
		 *
		 * @param skillId The ID of the skill.
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		removeSkillFromUser(
			skillId: number | string,
			userId: number | string,
			options?: {
				/** Sets whether the userId given is the external_id of the user. By default, the value is "false". */
				external_id?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Deletes the association between a specific skill and a user.
		 *
		 * @param skillId The ID of the skill.
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		removeSkillFromUser(
			skillId: number | string,
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the user. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Retrieves all skills associated with a specific user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the user's skills.
		 */
		getUserSkills(
			userId: number | string,
			options?: {
				/** Sets whether the userId given is the external_id of the user. By default, the value is "false". */
				external_id?: boolean;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Retrieves all skills associated with a specific user.
		 *
		 * @param userId The ID of the user, or their external ID.
		 * @param options Optional parameters.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the user's skills.
		 */
		getUserSkills(
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the user. By default, the value is "false". */
						external_id?: boolean;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Connects a skill to a course.
		 *
		 * @param skillId The ID of the skill.
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillToCourse(
			skillId: number | string,
			courseId: number | string,
		): Promise<any>;
		/**
		 * Connects a skill to a course.
		 *
		 * @param skillId The ID of the skill.
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillToCourse(
			skillId: number | string,
			courseId: number | string,
			callback: Callback,
		): void;

		/**
		 * Connects a group of skills to a job.
		 *
		 * @param groupId The ID of the skills group.
		 * @param jobId The ID of the job.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillGroupToJob(
			groupId: number | string,
			jobId: number | string,
		): Promise<any>;
		/**
		 * Connects a group of skills to a job.
		 *
		 * @param groupId The ID of the skills group.
		 * @param jobId The ID of the job.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillGroupToJob(
			groupId: number | string,
			jobId: number | string,
			callback: Callback,
		): void;

		/**
		 * Connects a group of skills to a course.
		 *
		 * @param groupId The ID of the skills group.
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillGroupToCourse(
			groupId: number | string,
			courseId: number | string,
		): Promise<any>;
		/**
		 * Connects a group of skills to a course.
		 *
		 * @param groupId The ID of the skills group.
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		connectSkillGroupToCourse(
			groupId: number | string,
			courseId: number | string,
			callback: Callback,
		): void;

		/**
		 * Assesses the job skills of a user.
		 *
		 * @param jobId The ID of the job.
		 * @param userId The ID of the user, their external ID, or their email.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		assessUserJobSkills(
			jobId: number | string,
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the user. */
						external_id?: boolean;
						/** Sets whether the userId given is the email of the user. */
						is_email?: boolean;
						/** Sets whether the skill IDs given are skill titles. */
						title?: boolean;
						/** Assessment score type. Accepted values "1" or "2". */
						type_id?: number | string;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, assessment comment. */
				comment: string;
				/** Required, e.g. [{ id: 367, value: 10 }] */
				skillsScore: any[];
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Assesses the job skills of a user.
		 *
		 * @param jobId The ID of the job.
		 * @param userId The ID of the user, their external ID, or their email.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		assessUserJobSkills(
			jobId: number | string,
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the user. */
						external_id?: boolean;
						/** Sets whether the userId given is the email of the user. */
						is_email?: boolean;
						/** Sets whether the skill IDs given are skill titles. */
						title?: boolean;
						/** Assessment score type. Accepted values "1" or "2". */
						type_id?: number | string;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, assessment comment. */
				comment: string;
				/** Required, e.g. [{ id: 367, value: 10 }] */
				skillsScore: any[];
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Assesses one skill of a user.
		 *
		 * @param skillId The ID of the skill.
		 * @param userId The ID of the user, their external ID, or their email.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		assessUserSkill(
			skillId: number | string,
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the user. */
						external_id?: boolean;
						/** Sets whether the userId given is the email of the user. */
						is_email?: boolean;
						/** Assessment score type. Accepted values "1" or "2". */
						type_id?: number | string;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, assessment comment. */
				comment: string;
				/** Required, assessment score. */
				score: number;
				[key: string]: any;
			},
		): Promise<any>;
		/**
		 * Assesses one skill of a user.
		 *
		 * @param skillId The ID of the skill.
		 * @param userId The ID of the user, their external ID, or their email.
		 * @param options Optional parameters.
		 * @param requestObject Request object schema.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		assessUserSkill(
			skillId: number | string,
			userId: number | string,
			options:
				| {
						/** Sets whether the userId given is the external_id of the user. */
						external_id?: boolean;
						/** Sets whether the userId given is the email of the user. */
						is_email?: boolean;
						/** Assessment score type. Accepted values "1" or "2". */
						type_id?: number | string;
						[key: string]: any;
				  }
				| undefined,
			requestObject: {
				/** Required, assessment comment. */
				comment: string;
				/** Required, assessment score. */
				score: number;
				[key: string]: any;
			},
			callback: Callback,
		): void;

		/**
		 * Removes a skill from a group.
		 *
		 * @param skillId The ID of the skill.
		 * @param groupId The ID of the skills group.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		ungroupSkill(
			skillId: number | string,
			groupId: number | string,
		): Promise<any>;
		/**
		 * Removes a skill from a group.
		 *
		 * @param skillId The ID of the skill.
		 * @param groupId The ID of the skills group.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		ungroupSkill(
			skillId: number | string,
			groupId: number | string,
			callback: Callback,
		): void;

		/**
		 * Unlinks a skill from a course.
		 *
		 * @param skillId The ID of the skill.
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unlinkSkillFromCourse(
			skillId: number | string,
			courseId: number | string,
		): Promise<any>;
		/**
		 * Unlinks a skill from a course.
		 *
		 * @param skillId The ID of the skill.
		 * @param courseId The ID of the course.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unlinkSkillFromCourse(
			skillId: number | string,
			courseId: number | string,
			callback: Callback,
		): void;

		/**
		 * Unlinks a skill from a job.
		 *
		 * @param skillId The ID of the skill.
		 * @param jobId The ID of the job.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unlinkSkillFromJob(
			skillId: number | string,
			jobId: number | string,
		): Promise<any>;
		/**
		 * Unlinks a skill from a job.
		 *
		 * @param skillId The ID of the skill.
		 * @param jobId The ID of the job.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body. Empty on success (204).
		 */
		unlinkSkillFromJob(
			skillId: number | string,
			jobId: number | string,
			callback: Callback,
		): void;
	}

	interface BadgesModule {
		/**
		 * Returns a list of all badges according to their type
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of badges
		 */
		listBadges(options?: {
			/** The badge type of the badges requested. Possible values "schoox", "group", "academy". By default, the value is "schoox" */
			badge_type?: string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of all badges according to their type
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of badges
		 */
		listBadges(
			options:
				| {
						/** The badge type of the badges requested. Possible values "schoox", "group", "academy". By default, the value is "schoox" */
						badge_type?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Awards a badge to a list of users. Maximum 10 users per request.
		 *
		 * @param badgeid The ID of the badge to be awarded
		 * @param users Array of user IDs to award the badge to. Maximum 10 per request.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the badge awarding process
		 */
		awardBadge(badgeid: number | string, users: any[]): Promise<any>;
		/**
		 * Awards a badge to a list of users. Maximum 10 users per request.
		 *
		 * @param badgeid The ID of the badge to be awarded
		 * @param users Array of user IDs to award the badge to. Maximum 10 per request.
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the badge awarding process
		 */
		awardBadge(
			badgeid: number | string,
			users: any[],
			callback: Callback,
		): void;
	}

	interface ContentModule {
		/**
		 * Returns Details about the Academy content.
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of content items
		 */
		listContent(options?: {
			/** Starting Position */
			start?: number;
			/** Number of content items to return per request, up to a maximum of 20. Defaults to 20 */
			limit?: number;
			/** Content items ordering. Possible values are 'title', 'time_added', 'time_modified'. Defaults to 'time_added' */
			order_by?: string;
			/** Content items ordering direction. Possible values are 'asc' or 'desc'. Defaults to 'desc' */
			direction?: string;
			/** Filters content items by their category ID */
			category_id?: number | string;
			/** Filters content items by their type ID. Possible values are 1 (Web Resources), 2 (Files) */
			type_id?: number | string;
			/** Filters content items by their sub type ID. Possible values are 1 (Online Video), 2 (Online Document), 3 (Online Article), 4 (Online Photo), 5 (Academic Link), 6 (Website), 7 (Document), 8 (Video), 9 (Image), 10 (Audio), 11 (Scorm) */
			sub_type_id?: number | string;
			/** Filters content items by their tags */
			tags?: string;
			/** Filters content items by their name */
			search?: string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns Details about the Academy content.
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of content items
		 */
		listContent(
			options:
				| {
						/** Starting Position */
						start?: number;
						/** Number of content items to return per request, up to a maximum of 20. Defaults to 20 */
						limit?: number;
						/** Content items ordering. Possible values are 'title', 'time_added', 'time_modified'. Defaults to 'time_added' */
						order_by?: string;
						/** Content items ordering direction. Possible values are 'asc' or 'desc'. Defaults to 'desc' */
						direction?: string;
						/** Filters content items by their category ID */
						category_id?: number | string;
						/** Filters content items by their type ID. Possible values are 1 (Web Resources), 2 (Files) */
						type_id?: number | string;
						/** Filters content items by their sub type ID. Possible values are 1 (Online Video), 2 (Online Document), 3 (Online Article), 4 (Online Photo), 5 (Academic Link), 6 (Website), 7 (Document), 8 (Video), 9 (Image), 10 (Audio), 11 (Scorm) */
						sub_type_id?: number | string;
						/** Filters content items by their tags */
						tags?: string;
						/** Filters content items by their name */
						search?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns Academy Content categories.
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of content categories
		 */
		listCategories(options?: {
			/** Number of content items to return per request, up to a maximum of 20. Defaults to 20 */
			limit?: number;
			/** Filters content items by their name */
			search?: string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns Academy Content categories.
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of content categories
		 */
		listCategories(
			options:
				| {
						/** Number of content items to return per request, up to a maximum of 20. Defaults to 20 */
						limit?: number;
						/** Filters content items by their name */
						search?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of Venues.
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of Venues
		 */
		listVenues(options?: {
			/** Starting Position */
			start?: number;
			/** Number of Venues to return per request, up to a maximum of 20. Defaults to 20 */
			limit?: number;
			/** Filters Venues by their name */
			search?: string;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of Venues.
		 *
		 * @param options Optional parameters
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of Venues
		 */
		listVenues(
			options:
				| {
						/** Starting Position */
						start?: number;
						/** Number of Venues to return per request, up to a maximum of 20. Defaults to 20 */
						limit?: number;
						/** Filters Venues by their name */
						search?: string;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Returns a list of available Timezones.
		 *
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of available Timezones
		 */
		listTimezones(): Promise<any>;
		/**
		 * Returns a list of available Timezones.
		 *
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of available Timezones
		 */
		listTimezones(callback: Callback): void;
	}

	interface GroupsModule {
		/**
		 * Returns a list of all academy groups.
		 *
		 * @param options Array accepting all the optional call values
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of groups
		 */
		listGroups(options?: {
			/** Starting Position (optional) */
			start?: number;
			/** Number of groups to return per request (optional) */
			limit?: number;
			[key: string]: any;
		}): Promise<any>;
		/**
		 * Returns a list of all academy groups.
		 *
		 * @param options Array accepting all the optional call values
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the list of groups
		 */
		listGroups(
			options:
				| {
						/** Starting Position (optional) */
						start?: number;
						/** Number of groups to return per request (optional) */
						limit?: number;
						[key: string]: any;
				  }
				| undefined,
			callback: Callback,
		): void;

		/**
		 * Associates a list of users to a group. Maximum of 10 users per request.
		 *
		 * @param groupid The ID of the group to associate the users with
		 * @param userIds An array of user IDs to add to the group
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the association
		 */
		addUserstoGroup(groupid: number | string, userIds: any[]): Promise<any>;
		/**
		 * Associates a list of users to a group. Maximum of 10 users per request.
		 *
		 * @param groupid The ID of the group to associate the users with
		 * @param userIds An array of user IDs to add to the group
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body containing the result of the association
		 */
		addUserstoGroup(
			groupid: number | string,
			userIds: any[],
			callback: Callback,
		): void;
	}

	interface UsageModule {
		/**
		 * Returns the calls remaining in the current one-minute window for your API key.
		 * This call also counts against the window it reports.
		 *
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body, e.g. { availableCalls: 2000, until: "2000-01-01T01:01:01+00:00" }
		 */
		getUsage(): Promise<any>;
		/**
		 * Returns the calls remaining in the current one-minute window for your API key.
		 * This call also counts against the window it reports.
		 *
		 * @param callback Optional. Called with (error, body). When given, the method returns nothing.
		 * @returns A Promise of the response body when no callback is given. Response body, e.g. { availableCalls: 2000, until: "2000-01-01T01:01:01+00:00" }
		 */
		getUsage(callback: Callback): void;
	}
}

export = Schoox;
