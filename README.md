# 🌍 WanderLust

WanderLust is a full-stack web application inspired by platforms like Airbnb, where users can explore, create, and manage travel listings. It allows users to share properties, upload images, and interact through reviews.

🔗 Live Demo: https://wanderlust-3sg5.onrender.com

---

## 🚀 Features

- 🔐 User Authentication (Signup / Login / Logout)
- 🏠 Create, Edit, Delete Listings
- 🖼️ Image Upload using Cloudinary
- ⭐ Add and Delete Reviews
- 👤 Authorization (Only owner can edit/delete)
- 📄 Flash Messages & Error Handling
- 🧠 MVC Architecture

---

## 🛠️ Tech Stack

### Frontend:
- EJS
- Bootstrap / CSS

### Backend:
- Node.js
- Express.js

### Database:
- MongoDB (Atlas)

### Other Tools:
- Cloudinary (Image Hosting)
- Multer (File Upload)
- Passport.js (Authentication)
- Express-Session

---

## 📂 Project Structure

WanderLust/ │ ├── models/        # Database schemas ├── routes/        # Route handling ├── controllers/   # Business logic ├── views/         # EJS templates ├── public/        # Static files (CSS, JS) ├── utils/         # Custom error handling └── app.js         # Main server file

---

## 🔄 How It Works

User → Route → Controller → Database → Response

---

## ⚙️ Installation

bash git clone https://github.com/your-username/WanderLust.git cd WanderLust npm install 

---

## 🔐 Environment Variables

Create a .env file and add:

ATLASDB_URL=your_mongodb_url SECRET=your_session_secret  CLOUD_NAME=your_cloudinary_name CLOUD_API_KEY=your_api_key CLOUD_API_SECRET=your_api_secret

---

## ▶️ Run the App

bash node app.js 

---

## 🌱 Future Enhancements

- 🛒 Booking System
- 💳 Payment Integration
- 📍 Map Integration
- 🔍 Advanced Search & Filters
- ⚛️ React Frontend Upgrade

---

## 📌 Conclusion

WanderLust demonstrates a complete backend-driven web application with authentication, database integration, and cloud-based image handling. It follows industry-standard practices and is a strong foundation for scalable applications.

---

## 🙌 Author

**Harsh Patel**
