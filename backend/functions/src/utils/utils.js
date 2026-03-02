// Validates if the issue description is too short
const validateIssue = (data) => {
  if (!data.title || data.title.length < 5) return false;
  return true;
};

module.exports = { validateIssue };