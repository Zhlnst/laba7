const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('Hello, CI/CD!'));

if (require.main === module) app.listen(port);

module.exports = app;
