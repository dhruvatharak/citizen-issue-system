const { db } = require('../../config/firebaseAdmin');

exports.getAllIssues = async (req, res) => {
  try {
    const snapshot = await db.collection('issues').get();
    const issues = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(issues);
  } catch (error) {
    res.status(500).send(error.message);
  }
};