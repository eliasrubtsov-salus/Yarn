/**
 * vulnerable-test-app
 * A sample Express app with intentionally vulnerable dependencies
 * for testing the vulnerability remediation agent.
 */

const express = require('express');
const _ = require('lodash');
const axios = require('axios');
const serialize = require('serialize-javascript');

const app = express();
app.use(express.json());

// Uses lodash 4.17.15 (CVE-2021-23337 - command injection via template)
app.get('/greet', (req, res) => {
  const name = req.query.name || 'World';
  const greeting = _.template('Hello <%= name %>!')({ name });
  res.send(greeting);
});

// Uses serialize-javascript 3.1.0 (CVE-2020-7660 - XSS)
app.get('/config', (req, res) => {
  const config = { user: req.query.user, role: 'viewer' };
  res.send(`<script>window.__CONFIG__ = ${serialize(config)}</script>`);
});

// Uses axios 0.21.1 (CVE-2021-3749 - ReDoS)
app.get('/fetch', async (req, res) => {
  try {
    const url = req.query.url || 'https://httpbin.org/get';
    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`vulnerable-test-app listening on port ${PORT}`);
});

module.exports = app;
