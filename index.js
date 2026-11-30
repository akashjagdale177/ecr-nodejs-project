const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ECR CI/CD Deployment</title>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: Arial, sans-serif;
      background: #0f172a;
      color: #f8fafc;
      min-height: 100vh;
      padding: 35px 20px;
    }

    .container {
      max-width: 1050px;
      margin: auto;
    }

    .header {
      margin-bottom: 30px;
    }

    .header h1 {
      font-size: 34px;
      color: #38bdf8;
      margin-bottom: 10px;
    }

    .header p {
      color: #94a3b8;
    }

    .status {
      display: inline-block;
      background: #064e3b;
      color: #4ade80;
      padding: 9px 16px;
      border-radius: 25px;
      margin-top: 20px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 18px;
      margin: 25px 0;
    }

    .card {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 14px;
      padding: 24px;
    }

    .card h3 {
      color: #7dd3fc;
      margin-bottom: 12px;
    }

    .card p {
      color: #cbd5e1;
      line-height: 1.7;
    }

    .section {
      background: #1e293b;
      border: 1px solid #334155;
      padding: 25px;
      border-radius: 14px;
      margin-top: 25px;
    }

    .section h2 {
      color: #38bdf8;
      margin-bottom: 20px;
    }

    .pipeline {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .step {
      background: #334155;
      padding: 13px 18px;
      border-radius: 8px;
      color: #f8fafc;
    }

    .success {
      color: #4ade80;
      font-weight: bold;
    }

    footer {
      color: #64748b;
      text-align: center;
      margin-top: 40px;
    }
  </style>
</head>

<body>
  <div class="container">

    <div class="header">
      <h1>🚀 ECR CI/CD Deployment</h1>
      <p>Automated Node.js deployment with GitHub Actions, Docker, AWS ECR and EC2.</      </p>
      <div class="status">● Application Running</div>
    </div>

    <div class="grid">
      <div class="card">
        <h3>Application</h3>
        <p>Node.js + Express</p>
      </div>

      <div class="card">
        <h3>CI/CD Tool</h3>
        <p>GitHub Actions</p>
      </div>

      <div class="card">
        <h3>Container Registry</h3>
        <p>Amazon Elastic Container Registry</p>
      </div>

      <div class="card">
        <h3>Deployment</h3>
        <p>Amazon EC2 + Docker</p>
      </div>
    </div>

    <div class="section">
      <h2>CI/CD Pipeline</h2>

      <div class="pipeline">
        <div class="step">Git Push</div>
        <div class="step">GitHub Actions</div>
        <div class="step">Build & Test</div>
        <div class="step">Docker Image</div>
        <div class="step">Amazon ECR</div>
        <div class="step">EC2 Deploy</div>
      </div>
    </div>

    <div class="section">
      <h2>Deployment Information</h2>
      <p>Application Status: <span class="success">ONLINE</span></p>
      <p>Container Port: 3000</p>
      <p>Server Port: 80</p>
      <p>Deployment Method: Automated CI/CD</p>
      <p>Image Storage: Amazon ECR</p>
    </div>

    <footer>
      Node.js CI/CD Project • GitHub Actions • AWS ECR • EC2
    </footer>

  </div>
</body>
</html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    application: 'ecr-nodejs-project',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Application running on port ${PORT}`);
});