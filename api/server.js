const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Dummy in-memory data store
let projects = [
    { id: 1, title: 'Automated CI/CD Pipeline', description: 'A GitHub Actions workflow for deployment' },
    { id: 2, title: 'Linux Server Automation', description: 'Shell scripts for system automation' }
];

// Routes
app.get('/api/projects', (req, res) => {
    res.json(projects);
});

app.get('/api/projects/:id', (req, res) => {
    const project = projects.find(p => p.id === parseInt(req.params.id));
    if (project) {
        res.json(project);
    } else {
        res.status(404).json({ error: 'Project not found' });
    }
});

app.post('/api/projects', (req, res) => {
    const newProject = {
        id: projects.length + 1,
        title: req.body.title,
        description: req.body.description
    };
    projects.push(newProject);
    res.status(201).json(newProject);
});

app.put('/api/projects/:id', (req, res) => {
    const project = projects.find(p => p.id === parseInt(req.params.id));
    if (project) {
        project.title = req.body.title || project.title;
        project.description = req.body.description || project.description;
        res.json(project);
    } else {
        res.status(404).json({ error: 'Project not found' });
    }
});

app.delete('/api/projects/:id', (req, res) => {
    const initialLength = projects.length;
    projects = projects.filter(p => p.id !== parseInt(req.params.id));
    if (projects.length < initialLength) {
        res.status(204).send();
    } else {
        res.status(404).json({ error: 'Project not found' });
    }
});

// Error handling for invalid routes
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(port, () => {
    console.log(`Dummy backend server running at http://localhost:${port}`);
});

// For demonstration only - this is a standalone file and not integrated with the portfolio