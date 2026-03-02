const { db } = require('../../config/firebaseAdmin');

// Function to fetch all issues for the Admin Dashboard
exports.getAllIssues = async () => {
  const snapshot = await db.collection('issues').orderBy('createdAt', 'desc').get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Function to update issue status (Admin only)
exports.updateStatus = async (issueId, newStatus) => {
  return await db.collection('issues').doc(issueId).update({
    status: newStatus,
    updatedAt: new Date().toISOString()
  });
};