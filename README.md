# Alabhya Srivastava - Professional Web Design

A stunning portfolio and services website showcasing professional web design expertise. Built with responsive HTML/CSS frontend and Node.js/Express backend.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running Locally](#running-locally)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Configuration](#configuration)
- [Security](#security)

## ✨ Features

### Frontend
- **Responsive Design** - Beautiful layouts that work on all devices
- **Interactive UI** - Smooth scrolling, form validation, animations
- **Service Pages**:
  - Home page with hero section and services overview
  - Services page with detailed offerings and pricing
  - Portfolio/Projects showcase of completed work
  - Blog with web design insights and tips
  - Pricing page with flexible plans
  - Contact form with validation
- **Modern Beige Theme** - Professional, elegant color scheme
- **Fast Loading** - Optimized for performance

### Backend
- **Express.js Server** - Fast, lightweight backend
- **RESTful API** - Clean, standard API endpoints
- **Contact Form** - Email notifications for inquiries
- **Blog Management** - Create and manage blog posts
- **Services & Pricing APIs** - Dynamic content management
- **CORS Enabled** - Secure cross-origin requests
- **Error Handling** - Comprehensive error responses

## 📁 Project Structure

```
alabhya-srivastava-web-design/
├── index.html              # Home page
├── services.html           # Web design services
├── portfolio.html          # Portfolio projects
├── blog.html              # Blog posts
├── pricing.html           # Pricing plans
├── server.js              # Express server
├── package.json           # Node dependencies
├── .env                   # Environment variables
├── .gitignore            # Git ignore file
├── netlify.toml          # Netlify deployment config
├── .github/
│   └── workflows/
│       └── deploy.yml    # GitHub Actions workflow
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional, for version control)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <your-repo-url>
   cd alabhya-srivastava-web-design
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env` file and update with your settings:
   ```bash
   PORT=5000
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   NODE_ENV=development
   ```

## 🏃 Running Locally

### Development Mode (with auto-reload)
```bash
npm run dev
```
The server will start at `http://localhost:5000`

### Production Mode
```bash
npm start
```

### Access the Website
- Open browser and navigate to `http://localhost:5000`
- Website is fully functional locally

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Health Check
```
GET /api/health
Response: { status: "OK", message: "Server is running" }
```

#### 2. Contact Form
```
POST /api/contact
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Your message here..."
}
Response: { success: true, message: "Thank you for your message!" }
```

#### 3. Get All Messages (Admin)
```
GET /api/contact/messages
Response: { success: true, count: 5, messages: [...] }
```

#### 4. Get All Blog Posts
```
GET /api/blog
Response: { success: true, count: 2, posts: [...] }
```

#### 5. Get Single Blog Post
```
GET /api/blog/:id
Response: { success: true, post: {...} }
```

#### 6. Create Blog Post
```
POST /api/blog
Body: {
  "title": "New Post",
  "category": "Web Development",
  "excerpt": "Post excerpt...",
  "content": "Full content..."
}
Response: { success: true, post: {...} }
```

#### 7. Get Services
```
GET /api/services
Response: { success: true, count: 3, services: [...] }
```

#### 8. Get Pricing
```
GET /api/pricing
Response: { success: true, tiers: [...] }
```

## 🌐 Deployment

### Option 1: Deploy to Netlify

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your GitHub repo
   - Netlify will auto-detect `netlify.toml`
   - Click "Deploy"

3. **Set Environment Variables**
   - Go to Site Settings → Build & Deploy → Environment
   - Add your `.env` variables

### Option 2: Deploy to Azure App Service

1. **Create Azure App Service**
   ```bash
   az webapp create --resource-group myResourceGroup \
     --plan myAppServicePlan --name alabhya-web-design
   ```

2. **Deploy using GitHub Actions**
   - Add Azure publish profile to GitHub Secrets
   - Push to main branch
   - Workflow automatically deploys

3. **Configure Environment Variables**
   - In Azure Portal: App Service → Configuration
   - Add application settings from `.env`

### Option 3: Deploy to Heroku

1. **Create Heroku App**
   ```bash
   heroku create alabhya-web-design
   heroku config:set PORT=5000
   ```

2. **Deploy**
   ```bash
   git push heroku main
   ```

## ⚙️ Configuration

### Email Configuration (for contact form)

1. **Gmail Setup**
   - Enable 2-factor authentication
   - Create App Password
   - Update `.env`:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   ```

2. **Alternative Email Services**
   - SendGrid, Mailgun, AWS SES
   - Update `server.js` transporter configuration

### Custom Domain

1. **Netlify**
   - Domain settings → Custom domains → Add domain
   - Update DNS records

2. **Azure**
   - App Service → Custom domains → Add custom domain
   - Verify domain ownership

3. **DNS Configuration**
   ```
   CNAME: your-domain.com → your-app.netlify.app
   ```

## 🔒 Security

### Implemented Features
- ✅ Input validation on form submissions
- ✅ CORS enabled for secure requests
- ✅ Environment variables for sensitive data
- ✅ Email sanitization
- ✅ Error handling without exposing details

### Recommendations

1. **Use HTTPS** - All deployments should use SSL/TLS
2. **Rate Limiting** - Add rate limiting to APIs
3. **Authentication** - Implement user authentication for admin functions
4. **Database Encryption** - Use encrypted database connections
5. **Environment Secrets** - Never commit `.env` to git

## 📊 Performance Optimization

- Minify CSS/JS in production
- Use CDN for static assets
- Enable gzip compression
- Implement caching headers
- Optimize images

## 🔧 Customization

### Change Website Details
1. All pages already display "Alabhya Srivastava"
2. Update contact information as needed
3. All colors are set to beige (#C4A57B and #8B7355)

### Add Your Services
1. Edit [services.html](services.html)
2. Update the service descriptions and pricing
3. Modify service icons or add new ones

### Update Portfolio Projects
1. Edit [portfolio.html](portfolio.html)
2. Replace project descriptions
3. Update project categories and icons

### Modify Blog Posts
1. Edit [blog.html](blog.html)
2. Add your own articles and insights
3. Update dates and categories

### Modify Colors (if desired)
Search for:
- `#C4A57B` (main beige) and replace
- `#8B7355` (dark beige) and replace

## 📱 Testing Locally

### Test Contact Form
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message that is long enough."
  }'
```

### Test Blog API
```bash
curl http://localhost:5000/api/blog
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in .env or use different port
PORT=3000 npm start
```

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Email Not Sending
- Verify Gmail app password is correct
- Check `.env` configuration
- Enable "Less secure apps" if not using 2FA

### Pages Not Loading
- Verify server is running
- Check browser console for errors
- Ensure HTML files are in project root

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [Netlify Deployment Guide](https://docs.netlify.com/)
- [Azure App Service Guide](https://docs.microsoft.com/en-us/azure/app-service/)

## 📄 License

This project is open source and available under the ISC License.

## 👤 Author

Created by Alabhya Srivastava

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📞 Support

For issues and questions, please open an issue in the repository or contact directly.

---

**Professional Web Design by Alabhya Srivastava** 🎨
