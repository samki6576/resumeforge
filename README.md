# 📝 ResumeForge - AI-Powered Resume Builder

<div align="center">

<img width="1873" height="947" alt="Screenshot (271)" src="https://github.com/user-attachments/assets/7d5d9c72-b95e-4948-808f-497395298892" />


**An intelligent web application that uses AI to help users create professional resumes with personalized bullet points, multiple templates, and PDF export.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://resumeforge.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/samki6576/resumeforge)
[![Made with React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Demo](#-demo)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Deployment](#-deployment)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🚀 Overview

**ResumeForge** is a full-stack web application that leverages AI to help job seekers create professional resumes effortlessly. Users simply describe their job role and achievements, and the AI generates polished, achievement-oriented bullet points. The application provides multiple templates, real-time preview, and one-click PDF export.

### Why ResumeForge?

- **Save Time**: Generate professional bullet points in seconds
- **Better Results**: AI-crafted content with quantifiable achievements
- **Professional Design**: Choose from 4 templates
- **No Sign-up Required**: Try it instantly (registration for saving resumes)
- **Free to Use**: Powered by Groq AI free tier

---

## ✨ Features

### 🤖 AI-Powered Bullet Points
- Describe your job role and achievements
- AI generates 4-5 professional bullet points
- Quantifiable results included (e.g., "Improved performance by 40%")
- Powered by **Groq Llama 3.3 70B**

### 🎨 4 Professional Templates

| Template | Style | Best For |
|----------|-------|----------|
| **Modern** | Clean with purple accents | Tech & Design roles |
| **Creative** | Bold gradients | Creative positions |
| **Minimal** | Clean whitespace | Executive roles |
| **Classic** | Traditional format | Corporate & Finance |

### 📄 PDF Export
- One-click PDF download
- Professional formatting preserved
- Auto-named with your name

### 🔐 User Authentication
- Secure JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Session management

### 💾 Resume Storage
- Save unlimited resumes
- Edit and update anytime
- Cloud storage with MongoDB Atlas

---

## 🎬 Demo

### Live Application
🔗 [https://resumeforge.vercel.app](https://resumeforge.vercel.app)

### Test Credentials
```
Email: test@example.com
Password: 123456
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 18** | UI Framework |
| **Tailwind CSS** | Styling |
| **React Router** | Navigation |
| **React Hot Toast** | Notifications |
| **HTML2PDF.js** | PDF Export |
| **Heroicons** | Icons |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime Environment |
| **Express.js** | API Framework |
| **MongoDB Atlas** | Database (Free Tier) |
| **Mongoose** | ODM |
| **JWT** | Authentication |
| **bcryptjs** | Password Hashing |
| **Groq SDK** | AI Integration |

### Deployment
| Service | Purpose |
|---------|---------|
| **Vercel** | Full-stack hosting |
| **MongoDB Atlas** | Cloud database |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                            │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (Vercel)                           │
│                    React + Tailwind CSS                        │
│  ┌─────────────────┐  ┌─────────────────────────────────────┐  │
│  │  Auth Pages     │  │  Dashboard + Resume Builder         │  │
│  │  (Login/Register)│  │  AI Assistant + Templates          │  │
│  └─────────────────┘  └─────────────────────────────────────┘  │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND API (Vercel)                        │
│              Node.js + Express + Serverless                    │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │  Auth API   │  │  Resume API │  │  AI API (Groq)          │ │
│  │  /register  │  │  /resume    │  │  /generate-bullets      │ │
│  │  /login     │  │  /resume/:id│  │  /generate-summary      │ │
│  │  /me        │  │  /resume    │  │  /suggest-skills        │ │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘ │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                 DATABASE (MongoDB Atlas)                       │
│  ┌─────────────────┐  ┌─────────────────────────────────────┐  │
│  │  Users          │  │  Resumes                           │  │
│  │  - name         │  │  - user (reference)                │  │
│  │  - email        │  │  - personalInfo                    │  │
│  │  - password     │  │  - experience (array)              │  │
│  │  - createdAt    │  │  - education (array)               │  │
│  └─────────────────┘  │  - skills (array)                  │  │
│                       │  - template                        │  │
│                       └─────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (free tier)
- Groq API key (free tier)

### Step 1: Clone the Repository
```bash
git clone https://github.com/samki6576/resumeforge.git
cd resumeforge
```

### Step 2: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../client
npm install
```

### Step 4: Set Up Environment Variables
Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
GROQ_API_KEY=your_groq_api_key
LLM_MODEL=llama-3.3-70b-versatile
```

### Step 5: Run the Application

**Backend:**
```bash
cd server
npm run dev
```

**Frontend:**
```bash
cd client
npm start
```

Visit `http://localhost:3000` to see the application.

---

## 🔑 Environment Variables

### Backend (.env)
| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | ✅ Yes |
| `MONGODB_URI` | MongoDB connection string | ✅ Yes |
| `JWT_SECRET` | JWT secret key | ✅ Yes |
| `GROQ_API_KEY` | Groq AI API key | ✅ Yes |
| `LLM_MODEL` | AI model (default: llama-3.3-70b-versatile) | ❌ No |

### Frontend (.env)
| Variable | Description | Required |
|----------|-------------|----------|
| `REACT_APP_API_URL` | Backend API URL | ✅ Yes |

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Resume
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/resume` | Create resume |
| GET | `/api/resume` | Get all resumes |
| GET | `/api/resume/:id` | Get single resume |
| PUT | `/api/resume/:id` | Update resume |
| DELETE | `/api/resume/:id` | Delete resume |

### AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/generate-bullets` | Generate bullet points |
| POST | `/api/ai/generate-summary` | Generate professional summary |
| POST | `/api/ai/suggest-skills` | Suggest skills |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/test` | Test API |

---

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **"Add New..."** → **"Project"**
4. Import your repository
5. Add environment variables
6. Click **"Deploy"**

### Deploy Backend Only
```bash
cd server
vercel --prod
```

### Deploy Frontend Only
```bash
cd client
vercel --prod
```

---

![Uploading Screenshot (273).png…]()


## 🔮 Future Enhancements

- [ ] **Cover Letter Generator** - AI-powered cover letters
- [ ] **LinkedIn Profile Optimizer** - Suggest improvements
- [ ] **More Templates** - 10+ professional designs
- [ ] **Collaborative Editing** - Share resumes with teams
- [ ] **Job Application Tracker** - Track applications
- [ ] **AI Interview Questions** - Generate questions based on resume
- [ ] **Multiple Languages** - Support for non-English resumes

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Write meaningful commit messages
- Update documentation as needed
- Test your changes thoroughly

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Contact

**Samra Safdar**

- Email: hismm8690@gmail.com
- GitHub: [@samki6576](https://github.com/samki6576)


---

## 🙏 Acknowledgments

- [Groq](https://groq.com/) for providing free AI API access
- [Vercel](https://vercel.com/) for free hosting
- [MongoDB Atlas](https://www.mongodb.com/atlas) for free database tier
- [Tailwind CSS](https://tailwindcss.com/) for amazing CSS framework
- [React](https://reactjs.org/) for the UI library

---

<div align="center">

**Made with ❤️ by Samra Safdar**

⭐ If you found this useful, please give it a star on GitHub!

</div>
