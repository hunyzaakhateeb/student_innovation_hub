const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// --- DATA STORE ---
// We simulate a logged-in user ID for this demo
const DEMO_USER_ID = "1AT24CS-USER"; 

let projects = [
    {
      _id: "1",
      title: "Money Manager",
      description: "A money management website helps users track income, expenses, and savings easily.",
      image: "data:image/jpeg;base64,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",
      author: "1AT24CS075",
      likedBy: [],   // Changed from 'likes: 0' to array of IDs
      starredBy: [], // Changed from 'stars: 0'
      comments: [],
      document: "" 
    }
    ,{
      _id: "2",
      title: "Coffee Website",
      description: "Responsive coffee website using HTML, CSS, JavaScript",
      image: "https://i.ytimg.com/vi/MYFgtnKMDp4/maxresdefault.jpg",
      author: "1AT24CS072",
      likedBy: [],   // Changed from 'likes: 0' to array of IDs
      starredBy: [], // Changed from 'stars: 0'
      comments: [],
      document: "" 
    }
];

// Re-add your other variables
let posts = [];
let userProfile = {
    name: "Student Name",
    email: "student@atria.edu",
    usn: "1AT24CS001",
    bio: "I love coding and robotics!",
    semester: "3rd"
};

// --- ROUTES ---

// 1. GET ALL PROJECTS
app.get('/api/projects', (req, res) => {
    // We attach a flag 'isLiked' so the frontend knows if YOU liked it
    const projectsWithUserStatus = projects.map(p => ({
        ...p,
        likes: p.likedBy.length, // Send the count
        stars: p.starredBy.length,
        isLiked: p.likedBy.includes(DEMO_USER_ID), // True if you liked it
        isStarred: p.starredBy.includes(DEMO_USER_ID)
    }));
    res.json(projectsWithUserStatus);
});

// 2. TOGGLE LIKE (Prevent duplicate likes)
app.put('/api/projects/:id/like', (req, res) => {
    const project = projects.find(p => p._id === req.params.id);
    if (!project) return res.status(404).json({ error: "Not found" });

    const index = project.likedBy.indexOf(DEMO_USER_ID);
    
    if (index === -1) {
        // User hasn't liked it -> Add Like
        project.likedBy.push(DEMO_USER_ID);
    } else {
        // User already liked it -> Remove Like (Toggle)
        project.likedBy.splice(index, 1);
    }

    // Return updated status
    res.json({ 
        likes: project.likedBy.length, 
        isLiked: project.likedBy.includes(DEMO_USER_ID) 
    });
});

// 3. TOGGLE STAR
app.put('/api/projects/:id/star', (req, res) => {
    const project = projects.find(p => p._id === req.params.id);
    if (!project) return res.status(404).json({ error: "Not found" });

    const index = project.starredBy.indexOf(DEMO_USER_ID);
    
    if (index === -1) {
        project.starredBy.push(DEMO_USER_ID);
    } else {
        project.starredBy.splice(index, 1);
    }

    res.json({ 
        stars: project.starredBy.length, 
        isStarred: project.starredBy.includes(DEMO_USER_ID) 
    });
});

// 4. ADD COMMENT (With Author)
app.put('/api/projects/:id/comment', (req, res) => {
    const project = projects.find(p => p._id === req.params.id);
    if (project) {
        // Store comment as an object now
        project.comments.push({
            text: req.body.comment,
            author: DEMO_USER_ID,
            date: new Date()
        });
        res.json(project);
    } else {
        res.status(404).json({ error: "Not found" });
    }
});

// 5. GET "MY REVIEWS" (Activity Log)
app.get('/api/my-activity', (req, res) => {
    // Filter projects where the user has interacted
    const myActivity = projects.filter(p => 
        p.likedBy.includes(DEMO_USER_ID) || 
        p.starredBy.includes(DEMO_USER_ID) ||
        p.comments.some(c => c.author === DEMO_USER_ID)
    ).map(p => ({
        ...p,
        // Only show MY comments in the review view
        myComments: p.comments.filter(c => c.author === DEMO_USER_ID)
    }));
    
    res.json(myActivity);
});

// --- STANDARD ROUTES (Keep these) ---
app.post('/api/projects', (req, res) => {
    const newProject = { 
        _id: Date.now().toString(), 
        ...req.body,
        likedBy: [], starredBy: [], comments: [] 
    };
    projects.unshift(newProject);
    res.json(newProject);
});
app.delete('/api/projects/:id', (req, res) => {
    projects = projects.filter(p => p._id !== req.params.id);
    res.json({ success: true });
});
app.get('/api/community', (req, res) => res.json(posts));
app.post('/api/community', (req, res) => {
    posts.unshift({ message: req.body.message, date: new Date() });
    res.json(posts[0]);
});
app.get('/api/profile', (req, res) => res.json(userProfile));
app.post('/api/profile', (req, res) => {
    userProfile = { ...userProfile, ...req.body };
    res.json(userProfile);
});

const PORT = 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));