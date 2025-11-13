# Movie Management System

A full-stack movie management application built with Next.js 14 (Frontend) and ASP.NET Core (Backend).

## Features

### Main Page (Movie List)
- Display all movies with title, genre, rating, and poster image
- **Search** movies by title (with debounced search)
- **Filter** by genre (Action, Comedy, Drama, Horror, Sci-Fi, Romance, Thriller, Animation, Documentary)
- **Sort** by title (A-Z, Z-A) or rating (Low-High, High-Low)
- Responsive grid layout

### Add Movie
- Add new movies with:
  - Title (Required, max 200 characters)
  - Genre (Optional, max 100 characters)
  - Rating (Optional, 0-10 scale)
  - Poster image (Optional, URL or file upload, max 500 characters for URL)
- Form validation with error messages
- Image upload or URL input support

### Edit Movie
- Click on any movie card to navigate to edit page
- Modify all movie properties
- Form validation
- Redirect to movie list after saving

### Delete Movie
- Delete button on each movie card
- Confirmation modal before deletion
- Immediate UI update after deletion

## Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Axios** for API calls
- **React Icons**

### Backend
- **ASP.NET Core 8.0**
- **Entity Framework Core**
- **PostgreSQL** database
- **Swagger** for API documentation

## Project Structure

```
PRN232_PE/
├── MovieManagement_FE/
│   └── movie-management/
│       ├── src/
│       │   ├── app/
│       │   │   ├── movies/
│       │   │   │   ├── create/
│       │   │   │   │   └── page.tsx
│       │   │   │   └── [id]/
│       │   │   │       └── edit/
│       │   │   │           └── page.tsx
│       │   │   ├── page.tsx
│       │   │   └── layout.tsx
│       │   ├── components/
│       │   │   ├── Header.tsx
│       │   │   ├── MovieCard.tsx
│       │   │   └── ImageUpload.tsx
│       │   ├── services/
│       │   │   └── movieService.ts
│       │   └── types/
│       │       └── movie.ts
│       └── package.json
└── MovieManagement_BE/
    └── MovieManagement/
        ├── API/
        │   └── Controllers/
        │       ├── MoviesController.cs
        │       └── UploadController.cs
        ├── Data/
        │   ├── AppDbContext.cs
        │   └── Entities/
        │       └── Movie.cs
        ├── Service/
        │   ├── MovieService.cs
        │   ├── DTOs/
        │   │   └── MovieDto.cs
        │   └── Interfaces/
        │       └── IMovieService.cs
        └── Repository/
            ├── MovieRepository.cs
            └── Interfaces/
                └── IMovieRepository.cs
```

## Local Development

### Prerequisites
- Node.js 18+ and npm
- .NET 8.0 SDK
- PostgreSQL 14+
- Docker (optional)

### Backend Setup

1. Navigate to backend directory:
```bash
cd MovieManagement_BE/MovieManagement
```

2. Update connection string in `appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=moviedb;Username=postgres;Password=yourpassword"
  }
}
```

3. Run migrations:
```bash
dotnet ef database update
```

4. Run the backend:
```bash
dotnet run
```

Backend will be available at `http://localhost:5000`
Swagger UI: `http://localhost:5000/swagger`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd MovieManagement_FE/movie-management
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Run the development server:
```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

## Deployment

### Option 1: Vercel (Frontend) + Render (Backend + Database)

#### Backend Deployment on Render

1. Create a PostgreSQL database on Render:
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "PostgreSQL"
   - Choose free tier
   - Copy the "Internal Database URL"

2. Deploy backend:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Root Directory**: `MovieManagement_BE/MovieManagement`
     - **Build Command**: `dotnet publish -c Release -o out`
     - **Start Command**: `dotnet out/MovieManagement.dll`
     - **Environment Variables**:
       - `CONNECTION_STRING`: [Your PostgreSQL Internal URL]
       - `ASPNETCORE_ENVIRONMENT`: `Production`

3. Note your backend URL (e.g., `https://your-app.onrender.com`)

#### Frontend Deployment on Vercel

1. Push your code to GitHub

2. Go to [Vercel Dashboard](https://vercel.com/dashboard)

3. Click "Add New" → "Project"

4. Import your GitHub repository

5. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `MovieManagement_FE/movie-management`
   - **Environment Variables**:
     - `NEXT_PUBLIC_API_URL`: `https://your-backend.onrender.com/api`

6. Click "Deploy"

### Option 2: Railway (Full Stack)

1. Create account on [Railway](https://railway.app/)

2. Create new project

3. Add PostgreSQL database:
   - Click "New" → "Database" → "PostgreSQL"
   - Copy the connection string

4. Deploy backend:
   - Click "New" → "GitHub Repo"
   - Select your repository
   - Configure:
     - **Root Directory**: `MovieManagement_BE/MovieManagement`
     - **Environment Variables**:
       - `CONNECTION_STRING`: [Your PostgreSQL URL]

5. Deploy frontend:
   - Click "New" → "GitHub Repo"
   - Select your repository
   - Configure:
     - **Root Directory**: `MovieManagement_FE/movie-management`
     - **Environment Variables**:
       - `NEXT_PUBLIC_API_URL`: [Your backend URL]/api

### Option 3: Docker Deployment

1. Build and run with Docker Compose:
```bash
docker-compose up -d
```

This will start:
- PostgreSQL database on port 5432
- Backend API on port 5000
- Frontend on port 3000

## Environment Variables

### Backend
- `CONNECTION_STRING`: PostgreSQL connection string
- `ASPNETCORE_ENVIRONMENT`: Development/Production
- `Cors:AllowedOrigins`: Allowed frontend origins (comma-separated)

### Frontend
- `NEXT_PUBLIC_API_URL`: Backend API URL

## API Endpoints

### Movies
- `GET /api/movies` - Get all movies (with optional query params: searchTerm, genre, sortBy, sortOrder)
- `GET /api/movies/{id}` - Get movie by ID
- `POST /api/movies` - Create new movie
- `PUT /api/movies/{id}` - Update movie
- `DELETE /api/movies/{id}` - Delete movie

### Upload
- `POST /api/upload/image` - Upload image file

## Database Schema

### Movies Table
| Column | Type | Constraints |
|--------|------|-------------|
| Id | int | Primary Key, Auto-increment |
| Title | varchar(200) | Required |
| Genre | varchar(100) | Optional |
| Rating | decimal(3,1) | Optional, Range: 0-10 |
| PosterUrl | varchar(500) | Optional |
| CreatedAt | timestamp | Auto-generated |
| UpdatedAt | timestamp | Auto-updated |

## Sample Data

The database is seeded with 5 sample movies:
1. The Shawshank Redemption (Drama, 9.3)
2. The Godfather (Crime, 9.2)
3. The Dark Knight (Action, 9.0)
4. Inception (Sci-Fi, 8.8)
5. Forrest Gump (Drama, 8.8)

## License

MIT

