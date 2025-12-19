# Shared User Directory

A real-time shared user directory app powered by PostgreSQL and Next.js.

## 🚀 Features

- **Cloud Database**: All users stored in PostgreSQL (not localStorage)
- **Real-time Updates**: Changes appear for everyone every 3 seconds
- **Add Users**: Simple form to add name, email, and role
- **Delete Users**: Remove users with one click
- **Shared Access**: Everyone sees the same data

## 📋 Database Setup

### Option 1: Vercel Postgres (Recommended)

1. Go to your Vercel project dashboard
2. Navigate to the **Storage** tab
3. Click **Create Database** → **Postgres**
4. Once created, click on your database
5. Go to the **.env.local** tab
6. Copy the `POSTGRES_PRISMA_URL` value
7. Update your `.env` file:
   ```
   DATABASE_URL="your-postgres-prisma-url-here"
   ```

### Option 2: Other PostgreSQL Providers

You can use any PostgreSQL provider:
- **Neon**: https://neon.tech
- **Supabase**: https://supabase.com
- **Railway**: https://railway.app
- **AWS RDS**
- **Google Cloud SQL**

Just get your connection string and add it to `.env`:
```
DATABASE_URL="postgresql://username:password@host:port/database"
```

## 🛠️ Setup Instructions

1. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

2. **Update your database URL** in `.env`:
   ```
   DATABASE_URL="your-actual-database-url"
   ```

3. **Run Prisma migrations** to create the database tables:
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🎯 How It Works

- **Frontend**: Users interact with forms and see the user list
- **API Routes**: `/api/users` handles GET, POST, and DELETE operations
- **Prisma**: ORM that communicates with PostgreSQL
- **PostgreSQL**: Cloud database storing all user data
- **Real-time**: Polls the database every 3 seconds for updates

## 📁 Project Structure

```
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── api/users/
│   │   │   └── route.ts       # API endpoints
│   │   └── page.tsx           # Main page
│   ├── components/
│   │   ├── user-form.tsx      # Form to add users
│   │   └── user-list.tsx      # Display users
│   ├── lib/
│   │   └── prisma.ts          # Prisma client
│   └── types/
│       └── user.ts            # User type definition
└── .env                       # Environment variables
```

## 🚢 Deploying to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add your `DATABASE_URL` environment variable in Vercel project settings
4. Deploy!

The database will be shared across all deployments and all users who visit your app.

## 💡 Tips

- Make sure your database URL is correct before running migrations
- The app polls every 3 seconds - adjust in `src/app/page.tsx` if needed
- For production, consider using webhooks or WebSockets for real-time updates
- Always keep your `.env` file private and never commit it to git
