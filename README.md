# Campus Resource Sharing Platform

A Next.js 14 web application for campus resource sharing and peer collaboration.

## Features

- 📚 **Resource Sharing**: Borrow and lend textbooks, lab equipment, notes, and tools
- 👥 **Project Matching**: Find collaborators based on shared interests using Jaccard similarity algorithm
- 💬 **Project Rooms**: Real-time collaboration spaces for teams
- ⭐ **Rating System**: Peer feedback and trust building
- 🔒 **Campus Email Verification**: Secure authentication with .edu domain validation
- 👨‍💼 **Admin Dashboard**: Moderation tools and reporting system
- 📱 **Responsive Design**: Mobile-first UI with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Prisma ORM + SQLite (dev) / PostgreSQL (production)
- **Authentication**: NextAuth.js v4
- **UI Components**: Radix UI primitives
- **Validation**: Zod
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd campus-resource-sharing
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-change-this"
NEXTAUTH_URL="http://localhost:3000"
```

Generate a secret key:
```bash
openssl rand -base64 32
```

4. **Initialize the database**
```bash
npx prisma db push
npx prisma generate
```

5. **Seed the database (optional)**
```bash
npm run db:seed
```

This creates:
- Admin user: `admin@myschool.edu` / `admin123`
- Student 1: `student1@myschool.edu` / `password123`
- Student 2: `student2@myschool.edu` / `password123`

6. **Run the development server**
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Project Structure

```
campus-resource-sharing/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/
│   │   ├── items/
│   │   │   ├── page.tsx
│   │   │   ├── add/page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── dashboard/
│   │   │   ├── borrowed/page.tsx
│   │   │   └── lent/page.tsx
│   │   ├── projects/
│   │   │   ├── match/page.tsx
│   │   │   └── [roomId]/page.tsx
│   │   ├── admin/page.tsx
│   │   ├── onboarding/interests/page.tsx
│   │   └── layout.tsx
│   ├── api/
│   │   ├── auth/
│   │   ├── items/
│   │   ├── borrow-requests/
│   │   ├── projects/
│   │   └── admin/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   ├── Navbar.tsx
│   ├── ItemCard.tsx
│   └── SessionProvider.tsx
├── lib/
│   ├── auth.ts
│   ├── prisma.ts
│   ├── utils.ts
│   ├── matching.ts
│   └── constants.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## Key Features Implementation

### Authentication
- Campus email validation (`.edu` domains only)
- Secure password hashing with bcrypt
- JWT-based sessions with NextAuth.js

### Resource Sharing
- Create, browse, and search item listings
- Request to borrow items
- Automated return reminders (Vercel Cron)
- Rating and review system

### Project Matching
- Interest-based matching using Jaccard similarity
- Top 10 matches based on shared interests
- Create and manage project rooms

### Admin Features
- View all items, users, and reports
- Delete items and ban users
- Dismiss or action reports

## Database Schema

See `prisma/schema.prisma` for the complete database schema including:
- User
- UserInterest
- Item
- BorrowRequest
- Review
- ProjectRoom
- ProjectRoomMember
- Message
- Report

## API Routes

### Authentication
- `POST /api/auth/register` - Create new user
- `POST /api/auth/[...nextauth]` - NextAuth handlers

### Items
- `GET /api/items` - List/search items
- `POST /api/items` - Create item
- `GET /api/items/[id]` - Get item details
- `PUT /api/items/[id]` - Update item
- `DELETE /api/items/[id]` - Delete item

### Borrow Requests
- `POST /api/borrow-requests` - Create request
- `PATCH /api/borrow-requests/[id]` - Update status/return

### Projects
- `GET /api/projects/match` - Get matched users
- `POST /api/projects/rooms` - Create project room
- `GET /api/projects/rooms/[roomId]` - Get room details
- `POST /api/projects/rooms/[roomId]/messages` - Send message

### Admin
- `GET /api/admin/reports` - Get all reports
- `PATCH /api/admin/reports/[id]` - Update report status
- `DELETE /api/admin/users/[id]` - Ban user

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Database Migration

For production with PostgreSQL:

1. Update `DATABASE_URL` in `.env`:
```env
DATABASE_URL="postgresql://user:password@host:5432/dbname"
```

2. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

3. Run migrations:
```bash
npx prisma migrate dev
npx prisma generate
```

## Development

### Run Prisma Studio
```bash
npm run db:studio
```

### Database Migrations
```bash
npx prisma migrate dev --name migration_name
```

### Type Checking
```bash
npx tsc --noEmit
```

### Linting
```bash
npm run lint
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | Database connection string | Yes |
| `NEXTAUTH_SECRET` | Secret for JWT signing | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | No |
| `CLOUDINARY_API_KEY` | Cloudinary API key | No |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | No |

## Security Features

- Email domain validation
- Password hashing with bcrypt
- JWT-based authentication
- Protected API routes
- CSRF protection
- Input validation with Zod

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - See LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub.

## Roadmap

- [ ] Email notifications (Resend/Nodemailer)
- [ ] Real-time chat with WebSockets
- [ ] Advanced search filters
- [ ] File uploads for project rooms
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Multi-campus support

## Credits

Built with Next.js, TypeScript, Tailwind CSS, and Prisma.
