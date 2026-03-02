# SocialApp

A full-stack social media application where users can create posts with images and captions, and browse a live feed of posts.

## Tech Stack

**Frontend**
- React 19
- React Router DOM
- Axios
- Vite

**Backend**
- Node.js / Express
- MongoDB + Mongoose
- Multer (file uploads)
- ImageKit (cloud image storage)
- dotenv

## Project Structure

```
SocialApp/
├── Backend/
│   ├── server.js          # Entry point, connects to DB and starts server
│   └── src/
│       ├── app.js         # Express app, route definitions
│       ├── db/
│       │   └── db.js      # MongoDB connection
│       ├── models/
│       │   └── post.model.js     # Post schema (image URL + caption)
│       └── services/
│           └── storage.service.js  # ImageKit upload logic
└── Frontend/
    └── src/
        ├── pages/
        │   ├── CreatePost.jsx  # Form to create a new post
        │   └── Feed.jsx        # Scrollable post feed with like functionality
        └── components/
```

## API Endpoints

| Method | Endpoint       | Description              |
|--------|----------------|--------------------------|
| POST   | `/create-post` | Upload image and create post |
| GET    | `/posts`       | Retrieve all posts       |

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB instance (local or Atlas)
- [ImageKit](https://imagekit.io/) account and private key

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env.local` file in the `Backend/` directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Start the server:

```bash
node server.js
```

The API will be available at `http://localhost:3000`.

### Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Features

- **Create Post** — Upload an image, add a caption, and share it instantly
- **Feed** — Browse all posts in a card-based layout
- **Like Posts** — Like or unlike posts; double-click an image to like
- **Image Preview** — Preview selected images before submitting
