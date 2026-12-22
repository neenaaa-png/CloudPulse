require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'CloudPulse API is running'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`CloudPulse API listening on http://localhost:${PORT}`);
});