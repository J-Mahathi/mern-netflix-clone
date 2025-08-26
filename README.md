# Netflix Clone 🎬

A full-stack Netflix clone built with **React.js, Tailwind CSS, Zustand** (frontend) and **Node.js, Express, MongoDB** (backend).
This project is for educational purposes only.

---

## 🚀 Tech Stack
- **Frontend:** React.js, Vite, Tailwind CSS, Zustand  
- **Backend:** Node.js, Express.js, MongoDB  
- **Other:** JWT Authentication, bcrypt, cookie-parser, TMDB API  

---

## 📂 Project Setup

### 1. Clone the repository
git clone (example: https://github.com/your-username/netflix-clone.git)
cd netflixClone

## Run the following at the root level 
 > npm install

## Then go to the frontend folder and install Vite dependencies:
 > cd frontend
 > npm install

### Create a .env file in the root of your backend and add:
 > **MONGO_URI**=mongodb+srv://<username>:<password>@cluster0.cmj5tdg.mongodb.net/netflixclone_db?retryWrites=true&w=majority&appName=Cluster0
 > **JWT_SECRET**=enter any secret word of your own
 > **NODE_ENV**=development
 > **TMDB_API_KEY**=your_tmdb_api_key

### Running the Project
Since the app is split into frontend and backend, run them separately:

**Backend**
 > **node server.js** ( if you have nodemon installed enter nodemon server.js )

**Frontend**
 > Inside the frontend folder: **npm run dev**

**Notes:**
• Make sure you have Node.js and npm installed.
• You need a valid TMDB API key for fetching movie/TV show data.
• MongoDB Atlas connection string should be updated with your own credentials.

✨**Features:**
• User authentication (JWT, bcrypt)
• Browse movies & TV shows (via TMDB API)
• Responsive UI with Tailwind CSS
• State management with Zustand
• Backend with Node.js + Express + MongoDB
