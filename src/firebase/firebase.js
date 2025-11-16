const admin = require("firebase-admin");
const mchsCert = require("./mchs-firebase-account.json");

admin.initializeApp({
  credential: admin.credential.cert(mchsCert),
});

module.exports = admin;
