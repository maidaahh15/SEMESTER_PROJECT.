# BuzzBoard

A modern, full-featured blogging and publishing platform built with HTML, CSS, JavaScript, Node.js, and MongoDB. BuzzBoard combines the best of content creation with AI-powered writing assistance, rich media support, and engaging social features.

![BuzzBoard](https://img.shields.io/badge/BuzzBoard-v1.0.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

### Core Platform Features
- **User Authentication**: Secure JWT-based login/register system with password hashing
- **Article Management**: Create, edit, delete, and publish articles with rich content
- **Rich Text Editor**: Full-featured WYSIWYG editor with formatting tools (bold, italic, headings, lists, links, images, videos)
- **Media Support**: Upload and embed images and videos directly in articles
- **Social Features**: 
  - Like/unlike articles
  - Follow/unfollow users
  - Comment system with replies
  - Share articles (Web Share API + clipboard fallback)
  - Save/bookmark articles for later reading
- **User Profiles**: Complete profile pages with articles, saved content, followers, following, and statistics
- **Settings Page**: Manage profile, change password, upload avatar, and account settings
- **Responsive Design**: Modern, mobile-first design with beautiful UI/UX
- **Real-time Updates**: Dynamic UI updates for likes, comments, and follows

### AI Chatbot Features
- **Floating Chatbot**: Always-available AI assistant on all pages
- **OpenAI Integration**: Powered by OpenAI GPT-4o-mini for intelligent responses
- **Writing Assistance**: Help with article writing and improvement
- **Content Recommendations**: Suggest topics and trending content
- **Context-Aware**: Different suggestions based on current page (editor, article, profile)
- **Article Analysis**: Get AI-powered feedback on your writing with detailed analysis
- **Conversation History**: Maintains context across multiple messages for better assistance

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT tokens
- **Styling**: Custom CSS with responsive design
- **AI Integration**: OpenAI API (GPT-4o-mini) with fallback to mock responses

## Project Structure

```
/
├── server/
│   ├── server.js              # Main Express server
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── models/
│   │   ├── User.js           # User schema
│   │   ├── Article.js        # Article schema
│   │   ├── Comment.js       # Comment schema
│   │   └── Like.js           # Like schema
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   ├── articles.js       # Article CRUD routes
│   │   ├── users.js          # User profile routes
│   │   └── chatbot.js        # Chatbot API routes
│   └── middleware/
│       └── auth.js           # JWT middleware
├── public/
│   ├── index.html            # Home feed page
│   ├── article.html          # Article reading page
│   ├── editor.html           # Article editor page
│   ├── profile.html          # User profile page
│   ├── settings.html         # User settings page
│   ├── login.html            # Authentication page
│   ├── css/
│   │   ├── main.css          # Global styles
│   │   ├── editor.css        # Editor-specific styles
│   │   ├── profile.css       # Profile page styles
│   │   ├── settings.css      # Settings page styles
│   │   ├── chatbot.css       # Chatbot styles
│   │   └── auth.css          # Authentication styles
│   └── js/
│       ├── main.js           # Shared utilities
│       ├── auth.js           # Authentication logic
│       ├── home.js           # Home page logic
│       ├── article.js        # Article page logic
│       ├── editor.js         # Editor functionality
│       ├── profile.js        # Profile page logic
│       ├── settings.js       # Settings page logic
│       └── chatbot.js        # Chatbot functionality
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/buzzboard.git
   cd buzzboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/buzzboard
   # OR for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<dbname>?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=3000
   NODE_ENV=development
   
   # OpenAI API Configuration (for chatbot)
   OPENAI_API_KEY=your_openai_api_key_here
   OPENAI_MODEL=gpt-4o-mini  # Optional: specify model (default: gpt-4o-mini)
   ```

4. **Start MongoDB**
   - **Local**: Make sure MongoDB is running on your system
   - **Atlas**: No local installation needed, just use the connection string

5. **Run the application**
   ```bash
   # Production mode
   npm start
   
   # Development mode (with auto-restart)
   npm run dev
   ```

6. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

### First Time Setup
1. Register a new account
2. Create your first article using the rich text editor
3. Explore the social features (like, comment, follow)
4. Try the AI chatbot for writing assistance

## 📊 Database Setup

### Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/buzzboard`

### MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Add your IP address to Network Access (or use 0.0.0.0/0 for development)
5. Get your connection string from "Connect" → "Connect your application"
6. Update `.env` with your Atlas connection string

The application automatically connects using the `MONGODB_URI` from your `.env` file.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/change-password` - Change user password
- `DELETE /api/auth/account` - Delete user account

### Articles
- `GET /api/articles` - Get all articles (with pagination)
- `GET /api/articles/:id` - Get single article
- `POST /api/articles` - Create new article
- `PUT /api/articles/:id` - Update article
- `DELETE /api/articles/:id` - Delete article
- `PUT /api/articles/:id/publish` - Toggle article publish status
- `POST /api/articles/:id/like` - Like/unlike article
- `GET /api/articles/:id/comments` - Get article comments
- `POST /api/articles/:id/comments` - Add comment
- `DELETE /api/articles/:id/comments/:commentId` - Delete comment
- `POST /api/articles/upload-media` - Upload image or video file

### Users
- `GET /api/users/profile/:username` - Get user profile
- `GET /api/users/:username/articles` - Get user's articles
- `POST /api/users/:userId/follow` - Follow/unfollow user
- `GET /api/users/:userId/followers` - Get user's followers
- `GET /api/users/:userId/following` - Get users being followed
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/search` - Search users by username
- `POST /api/users/save-article/:articleId` - Save article to bookmarks
- `DELETE /api/users/save-article/:articleId` - Remove article from bookmarks
- `GET /api/users/saved-articles` - Get user's saved articles

### Chatbot
- `POST /api/chatbot/message` - Send message to chatbot
- `GET /api/chatbot/suggestions` - Get suggested questions
- `POST /api/chatbot/analyze-article` - Analyze article content

## Features Overview

### User Authentication
- Secure JWT-based authentication
- Password hashing with bcrypt
- Protected routes and middleware
- User session management

### Article Management
- Rich text editor with formatting tools
- Image upload support
- Article drafts and publishing
- Reading time calculation
- Tag system

### Social Features
- Like and unlike articles
- Follow/unfollow users
- Comment system with replies
- User profiles with statistics

### AI Chatbot Integration
- Floating chatbot on all pages
- OpenAI GPT-4o-mini integration for intelligent responses
- Context-aware suggestions based on current page
- Writing assistance and tips
- Content recommendations
- AI-powered article analysis with detailed feedback
- Conversation history for context-aware responses
- Automatic fallback to mock responses if API is unavailable

## AI Integration

The chatbot is fully integrated with OpenAI API and uses GPT-4o-mini by default.

### OpenAI Configuration

1. **Get your OpenAI API key**:
   - Sign up at [OpenAI](https://platform.openai.com/)
   - Navigate to API Keys section
   - Create a new API key

2. **Add to `.env` file**:
   ```env
   OPENAI_API_KEY=sk-your-api-key-here
   OPENAI_MODEL=gpt-4o-mini  # Optional: change model if desired
   ```

3. **Available Models**:
   - `gpt-4o-mini` (default, recommended for cost-effectiveness)
   - `gpt-4o` (better quality, higher cost)
   - `gpt-4-turbo` (high quality)
   - `gpt-3.5-turbo` (faster, lower cost)

4. **Features**:
   - Automatic conversation history management
   - Context-aware responses based on page location
   - Article analysis with structured feedback
   - Graceful fallback to mock responses if API fails

### How It Works

The chatbot automatically:
- Uses OpenAI API when `OPENAI_API_KEY` is configured
- Maintains conversation context for better responses
- Provides writing tips, content recommendations, and article analysis
- Falls back to mock responses if the API is unavailable or fails

**Note**: The chatbot will work without an API key (using mock responses), but for the best experience, configure your OpenAI API key.

## Development

### Adding New Features
1. Create API routes in `server/routes/`
2. Add corresponding frontend logic in `public/js/`
3. Update database models if needed
4. Add appropriate styling

### Database Schema
- **Users**: username, email, password, bio, avatar, followers, following
- **Articles**: title, content, author, tags, coverImage, likes, readingTime
- **Comments**: content, author, article, parentComment, likes
- **Likes**: user, article, type

## Deployment

### Environment Variables
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)
- `OPENAI_API_KEY`: OpenAI API key for chatbot (optional, falls back to mock responses)
- `OPENAI_MODEL`: OpenAI model to use (default: gpt-4o-mini)

### Production Considerations
- Use a production MongoDB instance
- Set secure JWT secrets
- Enable HTTPS
- Configure CORS properly
- Add rate limiting
- Implement proper error logging

## 🐛 Recent Fixes & Improvements

- ✅ Fixed rich text editor formatting issues (bold, italic, lists)
- ✅ Fixed share button functionality (Web Share API + clipboard fallback)
- ✅ Fixed save/bookmark button functionality
- ✅ Fixed like and comment features on article pages
- ✅ Fixed follow button on profile pages
- ✅ Fixed profile tabs (Followers, Following, Saved) loading
- ✅ Fixed search functionality from navbar
- ✅ Improved list item handling in editor (preserves structure when formatting)
- ✅ Enhanced error handling and user feedback
- ✅ Removed Google login functionality
- ✅ Improved event listener reliability
- ✅ Integrated OpenAI API for chatbot (replaced mock responses)
- ✅ Added conversation history support for context-aware responses
- ✅ Improved profile picture upload and display
- ✅ Fixed trending and recent filters on home page

## 🛠️ Development

### Project Structure
```
buzzboard/
├── server/                 # Backend code
│   ├── config/            # Database configuration
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API route handlers
│   ├── middleware/        # Custom middleware (auth, etc.)
│   └── server.js          # Express server setup
├── public/                # Frontend code
│   ├── *.html            # Page templates
│   ├── css/              # Stylesheets
│   ├── js/               # JavaScript modules
│   ├── images/           # Static images
│   └── uploads/          # User-uploaded media
├── scripts/               # Utility scripts
└── package.json          # Dependencies
```

### Adding New Features
1. Create API routes in `server/routes/`
2. Add corresponding frontend logic in `public/js/`
3. Update database models in `server/models/` if needed
4. Add appropriate styling in `public/css/`
5. Test thoroughly before submitting PR

### Code Style
- Use consistent indentation (2 spaces)
- Follow existing code patterns
- Add comments for complex logic
- Keep functions focused and modular

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by Medium.com's clean design and functionality
- Built with modern web technologies
- Integrated with OpenAI API for AI-powered chatbot
- Uses Font Awesome for icons
- Inter font family for typography

## 📧 Support

For issues, questions, or contributions, please open an issue on GitHub.

## 🎯 Roadmap

- [x] Real AI integration (OpenAI) ✅
- [ ] Email notifications
- [ ] Advanced search functionality with full-text search
- [ ] Article recommendations based on reading history
- [ ] Dark mode
- [ ] Mobile app (React Native)
- [ ] Real-time notifications
- [ ] Advanced analytics dashboard
- [ ] Article export (PDF, Markdown)
- [ ] Multi-language support

---

**Made with ❤️ using Node.js, Express, MongoDB, and Vanilla JavaScript**
