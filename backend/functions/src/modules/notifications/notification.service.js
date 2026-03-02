const { db } = require('../../config/firebaseAdmin');

exports.sendToUser = async (userId, message) => {
  return await db.collection('notifications').add({
    userId,
    message,
    read: false,
    timestamp: new Date().toISOString()
  });
};