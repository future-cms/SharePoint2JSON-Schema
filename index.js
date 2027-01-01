'use strict';

const app = require('./app');

const port = process.env.PORT || 8080;

app.listen(port, (err) => {
  if (err) throw err;
  console.log(`Your server is listening on port ${port} (http://localhost:${port})`);
});
