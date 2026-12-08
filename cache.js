const NodeCache = require('node-cache');

// 60-second TTL as specified in Task 5
const cache = new NodeCache({ stdTTL: 60 });

module.exports = cache;