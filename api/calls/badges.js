module.exports = function (schoox) {
  return {
    //#region GET /badges
    /**
     * Returns a list of all badges according to their type
     *
     * @param {Object}      [options]               Optional parameters
     * @param {String}      [options.badge_type]    The badge type of the badges requested. Possible values "schoox", "group", "academy". By default, the value is "schoox"
     * @param {Function}    callback                Callback function to handle the response
     * @param {String}      callback.error          Error message if any
     * @param {Array}       callback.body           Response body containing the list of badges
     */

    listBadges: function (options, callback) {
      schoox._get('badges', options, function (error, body) {
        callback(error, body || {});
      });
    },
    //#endregion

    //#region PUT /badges/:badgeid/award
    /**
     * Awards a badge to a list of users. Maximum 10 users per request.
     *
     * @param {String}      badgeid             The ID of the badge to be awarded
     * @param {Array}       users               Array of user IDs to award the badge to. Maximum 10 per request.
     * @param {Function}    callback            Callback function to handle the response
     * @param {String}      callback.error      Error message if any
     * @param {Object}      callback.body       Response body containing the result of the badge awarding process
     */

    awardBadge: function (badgeid, users, callback) {
      const requestObj = {
        user_ids: users,
      };

      schoox._put(
        `badges/${badgeid}/award`,
        {},
        requestObj,
        function (error, body) {
          callback(error, body || {});
        }
      );
    },
    //#endregion
  };
};
