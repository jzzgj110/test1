const express = require('express');

const app = express();

app.get('/ping', (req, res) => {
  res.json({ msg: 'pong' });
});

const port = 3000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

module.exports = app;
