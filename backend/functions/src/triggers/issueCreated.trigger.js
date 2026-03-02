const functions = require('firebase-functions');
const { db, admin } = require('../config/firebaseAdmin');

exports.onIssueCreated = functions.firestore
  .document('issues/{issueId}')
  .onCreate(async (snap, context) => {
    const issueData = snap.data();
    
    // Automation: Log this in the Global City Audit Log
    return db.collection('city_logs').add({
      action: "NEW_ISSUE_REPORTED",
      category: issueData.category,
      location: issueData.location || "Unknown",
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    });
  });