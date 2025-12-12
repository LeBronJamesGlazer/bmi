// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files from public/
app.use(express.static(path.join(__dirname, 'public')));

// Handle BMI calculation
app.post('/calculate-bmi', (req, res) => {
  let { weight, height } = req.body;
  weight = parseFloat(weight);
  height = parseFloat(height);

  if (!weight || !height || weight <= 0 || height <= 0) {
    return res.send(`
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>BMI Error</title>
          <link rel="stylesheet" href="/style.css">
        </head>
        <body>
          <main class="container">
            <div class="result" style="background:var(--red); color:white;">
              <p>Invalid input. Please enter positive numbers for weight and height.</p>
              <p><a href="/">Go back</a></p>
            </div>
          </main>
        </body>
      </html>
    `);
  }

  // Convert cm to meters if needed
  if (height > 3) height = height / 100;

  // Calculate BMI
  const bmi = Math.round((weight / (height * height)) * 10) / 10;

  // Determine category and CSS class
  let category = '';
  if (bmi < 18.5) category = 'underweight';
  else if (bmi < 24.9) category = 'normal';
  else if (bmi < 29.9) category = 'overweight';
  else category = 'obese';

  // Respond with styled page
  res.send(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>BMI Result</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <main class="container">
          <div class="result ${category}">
            <h1>Your BMI: ${bmi}</h1>
            <p>Category: <strong>${category}</strong></p>
            <p>Weight: ${weight} kg — Height: ${height} m</p>
            <p><a href="/">Calculate again</a></p>
          </div>
        </main>
      </body>
    </html>
  `);
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));