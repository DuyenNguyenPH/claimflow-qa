
import express from 'express';

const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'ClaimFlow API is running'
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`ClaimFlow server running at http://localhost:${PORT}`);
});
