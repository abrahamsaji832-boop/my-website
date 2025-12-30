// Import required modules
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
require('dotenv').config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.')); // Serve static files from current directory

// Configure email service (for contact form)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASSWORD || 'your-app-password'
    }
});

// In-memory storage for demo (replace with database in production)
const contactMessages = [];
const blogPosts = [
    {
        id: 1,
        title: "Web Design Best Practices 2025",
        category: "Web Design",
        date: "December 28, 2025",
        excerpt: "Learn the latest web design trends and best practices...",
        content: "Full content goes here"
    },
    {
        id: 2,
        title: "Creating User-Friendly Websites",
        category: "UX Design",
        date: "December 25, 2025",
        excerpt: "Tips for designing websites that users love...",
        content: "Full content goes here"
    }
];

// Routes

// GET - Home
app.get('/', (req, res) => {
    res.sendFile('index.html');
});

// GET - API health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Alabhya Srivastava Web Design Server is running' });
});

// POST - Contact form submission
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        if (message.length < 10) {
            return res.status(400).json({ error: 'Message must be at least 10 characters' });
        }

        // Store message in memory
        const contactMessage = {
            id: contactMessages.length + 1,
            name,
            email,
            message,
            timestamp: new Date()
        };
        contactMessages.push(contactMessage);

        // Send email (optional - configure with real email service)
        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: email,
                subject: 'Thank you for contacting MyWeb',
                html: `
                    <h2>Thank you for reaching out!</h2>
                    <p>Hi ${name},</p>
                    <p>We received your message and will get back to you as soon as possible.</p>
                    <p>Best regards,<br>MyWeb Team</p>
                `
            });
        } catch (emailError) {
            console.log('Email not sent (email service not configured):', emailError.message);
        }

        res.json({ 
            success: true, 
            message: 'Thank you for your message! We will respond soon.',
            data: contactMessage 
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error: ' + error.message });
    }
});

// GET - Get all contact messages (admin)
app.get('/api/contact/messages', (req, res) => {
    res.json({ 
        success: true, 
        count: contactMessages.length,
        messages: contactMessages 
    });
});

// GET - Blog posts
app.get('/api/blog', (req, res) => {
    res.json({ 
        success: true, 
        count: blogPosts.length,
        posts: blogPosts 
    });
});

// GET - Single blog post
app.get('/api/blog/:id', (req, res) => {
    const post = blogPosts.find(p => p.id === parseInt(req.params.id));
    if (!post) {
        return res.status(404).json({ error: 'Blog post not found' });
    }
    res.json({ success: true, post });
});

// POST - Create new blog post (admin)
app.post('/api/blog', (req, res) => {
    try {
        const { title, category, excerpt, content } = req.body;

        if (!title || !category || !excerpt) {
            return res.status(400).json({ error: 'Title, category, and excerpt are required' });
        }

        const newPost = {
            id: blogPosts.length + 1,
            title,
            category,
            date: new Date().toLocaleDateString(),
            excerpt,
            content: content || excerpt
        };

        blogPosts.push(newPost);
        res.status(201).json({ success: true, post: newPost });
    } catch (error) {
        res.status(500).json({ error: 'Server error: ' + error.message });
    }
});

// Services data
const services = [
    {
        id: 1,
        name: "Custom Website Design",
        description: "Beautiful, unique websites tailored to your brand",
        price: "$2,000 - $5,000"
    },
    {
        id: 2,
        name: "Responsive Design",
        description: "Websites that work perfectly on all devices",
        price: "$1,500 - $4,000"
    },
    {
        id: 3,
        name: "E-Commerce Web Design",
        description: "Professional online stores to showcase your products",
        price: "$2,500 - $6,000"
    }
];

// GET - Services
app.get('/api/services', (req, res) => {
    res.json({ 
        success: true, 
        count: services.length,
        services 
    });
});

// Pricing tiers
const pricing = [
    {
        id: 1,
        name: "Starter",
        price: 99,
        period: "per month",
        features: ["5 Projects", "10GB Storage", "Basic Support"]
    },
    {
        id: 2,
        name: "Professional",
        price: 299,
        period: "per month",
        features: ["Unlimited Projects", "100GB Storage", "Priority Support"]
    },
    {
        id: 3,
        name: "Enterprise",
        price: "Custom",
        period: "contact sales",
        features: ["Unlimited Everything", "Dedicated Support", "SLA Guarantee"]
    }
];

// GET - Pricing
app.get('/api/pricing', (req, res) => {
    res.json({ 
        success: true, 
        tiers: pricing 
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ╔═══════════════════════════════════════╗
    ║  Alabhya Srivastava Web Design Server ║
    ║  is Running!                          ║
    ╠═══════════════════════════════════════╣
    ║  Server:  http://localhost:${PORT}         ║
    ║  API:     http://localhost:${PORT}/api    ║
    ╚═══════════════════════════════════════╝
    `);
});

module.exports = app;
