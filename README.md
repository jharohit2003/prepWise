# 📌 PrepWise – AI Interview Practice Platform

PrepWise is an **AI-powered interview preparation platform** that simulates real interview experiences.  
It combines **Google Gemini API** for question generation and analysis with **Vapi's Voice Assistant** for realistic voice-based practice.  
Built with **Next.js** and integrated with **Firebase** for authentication and database management.

---
Live demo URL: https://prepwise-wine.vercel.app/

## ✨ Features

- 🎤 **Voice-based Interview Simulation** – Practice interviews with a lifelike AI interviewer using **Vapi Voice Assistant**.
- 🤖 **Smart Question Generation** – Powered by **Google Gemini API**, generates tailored technical, behavioral, and mixed interview questions.
- 🔒 **User Authentication** – Secure login and signup with **Firebase Authentication**.
- 💾 **Data Persistence** – Stores user transcripts, sessions, and feedback securely in **Firebase Firestore**.
- 📊 **Personalized Feedback** – Get AI-driven feedback on performance and areas of improvement.
- 🌐 **Modern Web App** – Built with **Next.js 14**, fully responsive and optimized for performance.

---

## 🛠️ Tech Stack

- **Frontend:** [Next.js](https://nextjs.org/) (React, TypeScript, Tailwind CSS)
- **Backend / APIs:** [Google Gemini API](https://ai.google.dev/), [Vapi.ai](https://vapi.ai/)
- **Database & Auth:** [Firebase](https://firebase.google.com/)
- **Hosting:** Vercel / Firebase Hosting

---

## 🚀 Getting Started

### 1. Clone the Repository

```
git clone https://github.com/your-username/prepwise.git
cd prepwise
```

### 2. Install Dependencies
```
npm install
```

### 3. Setup Environment Variables

Create a `.env.local` file in the root directory and add:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_VAPI_API_KEY=your_vapi_public_key
NEXT_PUBLIC_VAPI_WORKFLOW_ID=your_vapi_workflow_id
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```


### 4. Run the Development Server

```
npm run dev
```

App will be live at http://localhost:3000.

---

## 📸 Screenshots

(Add some screenshots/gifs of your app here)

---

## 🤝 Contributing

Contributions are welcome!  
Feel free to open issues and pull requests to improve PrepWise.

---

## 📜 License

This project is licensed under the MIT License.
