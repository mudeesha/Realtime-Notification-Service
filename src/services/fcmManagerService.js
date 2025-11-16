const tsgCert = require("../firebase/tgs-firebase-account.json");
const mchsCert = require("../firebase/mchs-firebase-account.json");
const db = require("../db");
const admin = require("firebase-admin");

const tsgApp = admin.initializeApp(
  {
    credential: admin.credential.cert(tsgCert),
  },
  "tgs"
);

const mchsApp = admin.initializeApp(
  {
    credential: admin.credential.cert(mchsCert),
  },
  "mchs"
);

const fetchClient = async (id) => {
  try {
    const [rows] = await db.execute(
      "SELECT system_identifier from api_clients WHERE id = ?",
      [id]
    );
    console.log("client : ", rows[0]);
    return rows[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};

const getFirebaseApp = async (client) => {
  try {
    if (client?.system_identifier === "tgs") {
      return tsgApp;
    }
    return mchsApp;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const sendPushNotification = async (app, payload) => {
  return app.messaging().send(payload);
};

module.exports = {
  getFirebaseApp,
  sendPushNotification,
  fetchClient,
};
