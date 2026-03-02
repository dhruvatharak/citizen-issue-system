const { onIssueCreated } = require('./src/triggers/issueCreated.trigger');
// If you are using TypeScript triggers, they get compiled to the 'lib' folder
// but for a simple project, you can just export the JS ones:

exports.onIssueCreated = onIssueCreated;