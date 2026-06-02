# ApexPlanet Authentication System 🚀

A futuristic authentication web application built using HTML, CSS, JavaScript, Bootstrap, and Firebase Authentication.

This project features a premium glassmorphism UI with cinematic space-themed visuals, real Google Authentication, Email/Password login system, responsive layouts, and a futuristic dashboard experience.

---

# 🌌 Live Features

✅ Futuristic Glassmorphism UI
✅ Firebase Authentication
✅ Google OAuth Login
✅ Email & Password Authentication
✅ Password Strength Meter
✅ Show / Hide Password
✅ Responsive Mobile Design
✅ Protected Dashboard
✅ Session Persistence
✅ Logout System
✅ Cinematic Space Background
✅ Interactive Hover Effects
✅ Smooth Animations

---

# 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Bootstrap 5
* Firebase Authentication
* Font Awesome
* Google Fonts

---

# 📂 Project Structure

apexplanet-auth-system/
│
├── index.html
├── register.html
├── dashboard.html
│
├── css/
│   ├── auth.css
│   └── dashboard.css
│
├── js/
│   ├── firebase.js
│   ├── login.js
│   ├── register.js
│   └── dashboard.js
│
├── assets/
│   └── images/
│       └── planet-bg.png
│
└── README.md

---

# 🔥 Firebase Setup

## 1. Create Firebase Project

Go to:

[Firebase Console](https://console.firebase.google.com?utm_source=chatgpt.com)

Create a new Firebase project.

---

## 2. Enable Authentication

Navigate to:

Authentication → Sign-in Method

Enable:

* Google Authentication
* Email/Password Authentication

---

## 3. Add Authorized Domains

Inside Firebase Authentication settings, add:

```text id="jlwmso"
localhost
127.0.0.1
yourusername.github.io
```

---

## 4. Add Firebase Configuration

Inside:

```text id="jlwmu8"
js/firebase.js
```

Add your Firebase config:

```javascript id="jlwmt7"
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

---

# 🚀 How to Run

## Method 1 — VS Code Live Server (Recommended)

1. Install Live Server extension
2. Open project folder
3. Right click `index.html`
4. Click:

```text id="jlwmd2"
Open with Live Server
```

---

# 🔐 Authentication Features

## Google Login

* Real Google OAuth popup
* Firebase session handling
* Persistent login

## Email/Password Login

* Real Firebase authentication
* Secure login system
* Validation support

## Registration System

* Password strength checker
* Confirm password validation
* Firebase account creation

---

# 📱 Responsive Design

The application is fully responsive for:

* Desktop
* Tablet
* Mobile Devices

---

# 🎨 UI Highlights

* Glassmorphism effects
* Space-themed cinematic background
* Neon gradients
* Hover animations
* Floating UI cards
* Modern SaaS dashboard design

---

# 📸 Screens Included

✅ Login Page
✅ Register Page
✅ Dashboard Page

---

# 🌍 Deployment

You can deploy this project using:

* GitHub Pages
* Netlify
* Vercel
* Firebase Hosting

---

# 📌 GitHub Deployment

After pushing to GitHub:

Go to:
Settings → Pages

Select:

```text id="jlwmo3"
Deploy from branch → main
```

Your website will become live globally.

---

# 👨‍💻 Developed By

B. Prathap
B.Tech Artificial Intelligence & Data Science
St. Joseph’s Institute of Technology

---

# ⭐ Project Objective

This project was developed as part of the ApexPlanet Internship Task to demonstrate:

* Frontend Development
* UI/UX Design
* Firebase Integration
* Authentication Systems
* Responsive Web Development

---

# 🚀 Future Improvements

* Dark / Light Mode Toggle
* Real Database Integration
* User Profile Editing
* Project Upload System
* Notifications
* Advanced Dashboard Analytics

---

# 📜 License

This project is created for educational and internship purposes.
