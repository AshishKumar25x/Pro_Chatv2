
# Pro Chat – Real-Time Language Learning Platform

A full-stack language learning and communication platform where users can connect with people, build friendships, exchange messages, share images, and communicate through video calls.



## Features

- **User Authentication:** Secure signup and login using JWT authentication.
- **User Profiles:** Personalized profiles with native language, learning language, bio, and location.
- **Friend Requests:** Send, receive, and accept friend requests.
- **Real-Time Messaging:** Instant messaging using WebSocket-based communication.
- **Media Sharing:** Share images and react to messages.
- **Video Calling:** One-to-one video calling with camera and microphone support.
- **Notifications:** Notifications for incoming friend requests and accepted connections.
- **Customizable Themes:** Multiple themes for a personalized experience.
- **Responsive Design:** User-friendly interface across different screen sizes.

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- DaisyUI
- TanStack React Query
- Stream Chat React SDK
- Stream Video React SDK

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- WebSocket-based real-time communication

## Project Structure

```text
pro_chat/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── lib/
│   │   └── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── store/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- MongoDB
- Stream API credentials

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd pro_chat
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
STREAM_KEY=your_stream_api_key
STREAM_SECRET=your_stream_api_secret
JWT_SECRET_KEY=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_STREAM_API_KEY=your_stream_api_key
```

Start the frontend:

```bash
npm run dev
```

### 4. Run the Application

Open your browser and visit:

http://localhost:5173

Make sure MongoDB is running and all environment variables are configured correctly.

## Future Improvements

- Group video calling
- Online/offline user status
- Message read receipts
- Language learning resources
- Improved user recommendations
