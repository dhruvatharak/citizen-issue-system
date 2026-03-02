exports.success = (res, data) => {
  res.status(200).json({ status: 'success', data });
};

exports.error = (res, message) => {
  res.status(500).json({ status: 'error', message });
};