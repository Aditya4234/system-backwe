const { createServer } = require('@vercel/express');
const app = require('./dist/app');

const server = createServer(app);

module.exports = server;