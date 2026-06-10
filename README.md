# ✈️ Wanderlust — MERN Travel Blog

A full-stack travel blog application built with **MongoDB, Express, React, and Node.js**.

## Features

| Feature | Details |
|--------|---------|
| **Blog Posts** | Rich stories with hero images, excerpts, read time |
| **Photo Gallery** | Multi-photo upload with lightbox viewer |
| **Video Player** | Embedded YouTube/Vimeo via react-player |
| **Interactive Maps** | Leaflet maps with numbered route stops & polylines |
| **Search & Filter** | Filter by tag/region + full-text search |
| **Query Form** | Contact form with full server-side validation |
| **Responsive** | Mobile-first design, works on all screen sizes |
| **Seed Data** | 6 sample blog posts auto-loaded on first run |

## Tech Stack

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- Multer (file uploads)
- express-validator

**Frontend**
- React 18 + React Router v6
- Leaflet + react-leaflet (maps)
- react-player (video)
- Axios (HTTP client)

## Project Structure

```
travel-blog/
├── server/
│   ├── models/
│   │   ├── Blog.js          # Blog post schema
│   │   └── Query.js         # Contact query schema
│   ├── routes/
│   │   ├── blogs.js         # CRUD blog endpoints
│   │   └── queries.js       # Query submission endpoints
│   ├── middleware/
│   │   └── upload.js        # Multer file upload config
│   ├── uploads/             # Uploaded images stored here
│   ├── index.js             # Express app + seed data
│   └── .env.example
└── client/
    └── src/
        ├── components/
        │   ├── Navbar.js    # Sticky transparent → solid nav
        │   ├── Footer.js
        │   ├── BlogCard.js  # Reusable blog card
        │   ├── MapView.js   # Leaflet map component
        │   └── Toast.js     # Notification toast
        └── pages/
            ├── Home.js      # Hero + featured + regions
            ├── Blogs.js     # Listing with search & filters
            ├── BlogDetail.js # Full post: story/photos/video/map
            └── Contact.js   # Trip planning query form
```

## Quick Start

### Prerequisites
- **Node.js** v18+
- **MongoDB** running locally (or MongoDB Atlas URI)

### 1. Clone & Install

```bash
git clone <your-repo>
cd travel-blog

# Install all dependencies
npm install         # root (concurrently)
cd server && npm install
cd ../client && npm install
```

### 2. Environment Setup

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/travel-blog
NODE_ENV=development
```

For MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/travel-blog
```

### 3. Start Development Servers

```bash
# From root — starts both server and client
npm run dev

# Or separately:
npm run server   # http://localhost:5000
npm run client   # http://localhost:3000
```

On first run, **6 sample travel blog posts** are auto-seeded into MongoDB.

## API Endpoints

### Blogs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/blogs` | List blogs (pagination, search, tag filter) |
| GET | `/api/blogs/featured` | Get featured blogs |
| GET | `/api/blogs/:slug` | Get single blog by slug |
| POST | `/api/blogs` | Create blog (multipart/form-data) |
| PUT | `/api/blogs/:id` | Update blog |
| DELETE | `/api/blogs/:id` | Delete blog |

### Queries
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/queries` | Submit a contact query |
| GET | `/api/queries` | List all queries (admin) |
| PATCH | `/api/queries/:id/status` | Update query status |

### Query Params for GET /api/blogs
- `page` — page number (default: 1)
- `limit` — items per page (default: 9)
- `tag` — filter by tag (e.g. `Asia`, `Europe`)
- `featured` — `true` for featured only
- `search` — full-text search across title, location, tags

## Creating a Blog Post (API)

```bash
curl -X POST http://localhost:5000/api/blogs \
  -F "title=My Amazing Trek" \
  -F "excerpt=A short description" \
  -F "content=<p>Full content here...</p>" \
  -F 'location={"name":"Kathmandu","country":"Nepal","lat":27.7,"lng":85.3}' \
  -F 'tags=["Asia","Hiking","Nature"]' \
  -F "author=Your Name" \
  -F "readTime=8" \
  -F "videoUrl=https://www.youtube.com/watch?v=..." \
  -F 'mapRoute=[{"name":"Kathmandu","lat":27.7,"lng":85.3,"order":1}]' \
  -F "coverImage=@/path/to/image.jpg"
```

## Customization

- **Theme colors** — edit CSS variables in `client/src/index.css`
- **Nav links** — `client/src/components/Navbar.js`
- **Regions list** — `client/src/pages/Blogs.js` (TAGS array)
- **Form subjects** — `client/src/pages/Contact.js` (SUBJECTS array)
- **Seed data** — `server/index.js` (seedData function)
