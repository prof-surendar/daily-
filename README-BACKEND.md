# Backend Setup Guide

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Supabase
1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Get your project URL and anon key from Settings > API
4. Update `.env.local` with your credentials

### 3. Setup Database
```bash
# Generate migration
npx drizzle-kit generate:pg

# Run migration
npx drizzle-kit push:pg
```

### 4. Environment Variables
Update `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
DATABASE_URL=your_supabase_database_url
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/session` - Check session

### Tasks
- `POST /api/tasks/create` - Create task
- `GET /api/tasks/list` - List user tasks
- `PUT /api/tasks/update` - Update task
- `DELETE /api/tasks/delete` - Delete task

### Events
- `POST /api/events/create` - Create event
- `GET /api/events/list` - List user events
- `PUT /api/events/update` - Update event
- `DELETE /api/events/delete` - Delete event

## 🗄️ Database Schema

### Tasks Table
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key)
- `title` (Text)
- `date` (Text)
- `is_completed` (Boolean)
- `created_at` (Timestamp)

### Events Table
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key)
- `title` (Text)
- `start_date` (Timestamp)
- `created_at` (Timestamp)

## 🔧 Usage Examples

### Create Task
```javascript
const response = await fetch('/api/tasks/create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Complete project',
    date: '2024-01-15'
  })
});
```

### List Tasks
```javascript
const response = await fetch('/api/tasks/list');
const { tasks } = await response.json();
```

### Update Task
```javascript
const response = await fetch('/api/tasks/update', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id: 'task-id',
    title: 'Updated title',
    date: '2024-01-16',
    isCompleted: true
  })
});
```