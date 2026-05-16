# 🚀 QueueSense – Real-Time Student Event Network

A production-ready full-stack SaaS platform built with **Next.js 14 App Router**, **Firebase**, **Tailwind CSS**, and **Framer Motion**.

---

## 🔥 Tech Stack
- **Next.js** (App Router, JavaScript only)
- **Firebase Auth** – Email/password authentication
- **Firestore** – Real-time database with `onSnapshot`
- **Tailwind CSS** – Dark glassmorphism UI
- **Framer Motion** – Page + card animations
- **react-hot-toast** – Notification toasts
- **date-fns** – Date formatting
- **lucide-react** – Icon library

---

## ⚙️ Setup Instructions

### 1. Clone / unzip the project
```bash
cd queuesense
```

### 2. Install dependencies
```bash
npm install
```

### 3. Firebase Project Setup
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication** → Email/Password
4. Create a **Firestore Database** (Start in test mode)
5. Go to Project Settings → Web App → Copy config

### 4. Configure Environment Variables
Edit `.env.local` with your Firebase config:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 5. Firestore Security Rules
In Firebase Console → Firestore → Rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    match /events/{eventId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
    match /notifications/{userId}/items/{itemId} {
      allow read, write: if request.auth.uid == userId;
      allow create: if request.auth != null;
    }
  }
}
```

### 6. Run Locally
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Folder Structure
```
queuesense/
├── app/
│   ├── layout.js            # Root layout + AuthProvider
│   ├── page.js              # Landing page
│   ├── globals.css          # Global styles
│   ├── login/page.js        # Login page
│   ├── signup/page.js       # Signup with role selection
│   ├── student/page.js      # Student dashboard
│   ├── college/page.js      # College admin dashboard
│   └── event/[id]/page.js   # Event detail page
├── components/
│   ├── Navbar.js            # Responsive nav with auth state
│   ├── EventCard.js         # Event card with RSVP
│   ├── EventFeed.js         # Filterable event grid
│   ├── EventForm.js         # College event creation form
│   └── Chatbot.js           # Floating AI chat widget
├── hooks/
│   ├── useAuth.js           # Auth context + Firebase auth
│   └── useEvents.js         # Firestore listeners + RSVP
├── lib/
│   └── firebase.js          # Firebase initialization
├── .env.local               # Environment variables
├── tailwind.config.js
├── next.config.js
└── README.md
```

---

## 🗄️ Firestore Schema

### `users/{uid}`
```json
{
  "name": "string",
  "email": "string",
  "role": "student | college",
  "createdAt": "Timestamp"
}
```

### `events/{eventId}`
```json
{
  "title": "string",
  "description": "string",
  "date": "string",
  "location": "string",
  "type": "hackathon | workshop | fest | other",
  "collegeId": "string (uid)",
  "attendees": ["uid1", "uid2", ...],
  "createdAt": "Timestamp"
}
```

### `notifications/{userId}/items/{itemId}`
```json
{
  "message": "string",
  "eventId": "string",
  "read": "boolean",
  "createdAt": "Timestamp"
}
```

---

## 🎯 Features
- ✅ Firebase Email/Password Auth with persistent sessions
- ✅ Role-based dashboards (Student / College Admin)
- ✅ Real-time Firestore event feed (`onSnapshot`)
- ✅ One-click RSVP using `arrayUnion`
- ✅ Live attendee count updates
- ✅ Event detail page with live data
- ✅ In-app notification system
- ✅ Floating AI chatbot widget (rule-based)
- ✅ Dark glassmorphism SaaS UI
- ✅ Framer Motion animations
- ✅ Fully responsive (mobile-first)
- ✅ Event type filters (hackathon / workshop / fest)

---

## 🚀 Deploy to Vercel
```bash
npx vercel --prod
```
Add environment variables in Vercel Dashboard → Settings → Environment Variables.

---

Built with ❤️ using Next.js + Firebase
