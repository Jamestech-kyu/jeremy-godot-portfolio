const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// About page
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// Contact page
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Auto-list projects
app.get('/projects', (req, res) => {
  const projectsDir = path.join(__dirname, 'public', 'projects');
  let projectList = [];

  if (fs.existsSync(projectsDir)) {
    const dirs = fs.readdirSync(projectsDir);
    projectList = dirs.filter(dir => fs.statSync(path.join(projectsDir, dir)).isDirectory());
  }

  let html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Projects - Jeremy Godot Portfolio</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <header>
        <h1>Jeremy Godot Portfolio</h1>
        <nav>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
      </header>
      <section id="projects">
        <h2>My Projects</h2>
        <div class="projects-grid">
  `;

  if (projectList.length > 0) {
    projectList.forEach(project => {
      html += `
        <div class="project-card">
          <h3>${project}</h3>
          <p>Godot HTML5 build available.</p>
          <a href="/project/${project}">Play Now</a>
        </div>
      `;
    });
  } else {
    html += `<p>No projects found. Add your Godot builds to /public/projects/</p>`;
  }

  html += `
        </div>
      </section>
      <footer>
        <p>&copy; ${new Date().getFullYear()} Jeremy Godot. All rights reserved.</p>
      </footer>
    </body>
    </html>
  `;

  res.send(html);
});

// Serve individual project builds
app.get('/project/:name', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/projects', req.params.name, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
