# Campus Resource Sharing Platform - Complete Setup Guide

## 📦 What You Downloaded

You have the **COMPLETE** Campus Resource Sharing application with all files needed to run it.

**Archive Contents:**
- ✅ 46 TypeScript/React files
- ✅ Complete Next.js 14 application
- ✅ All pages, components, and API routes
- ✅ Database schema and migrations
- ✅ Authentication system
- ✅ All features from the SRS document

---

## 🚀 Quick Start (5 minutes)

### Step 1: Extract the Archive

```bash
tar -xzf campus-resource-sharing-COMPLETE.tar.gz
cd campus-resource-sharing
```

### Step 2: Run the Setup Script

```bash
chmod +x setup.sh
./setup.sh
```

The script will:
- Install all dependencies
- Create your `.env` file
- Set up the database
- Optionally seed sample data

### Step 3: Start the Development Server

```bash
npm run dev
```

Visit **http://localhost:3000**

That's it! 🎉

---

## 📋 Manual Setup (if you prefer)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and update:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-generated-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

**Generate a secret:**
```bash
openssl rand -base64 32
```

### 3. Initialize Database

```bash
npx prisma generate
npx prisma db push
```

### 4. (Optional) Seed Database

```bash
npm run db:seed
```

**Sample accounts created:**
- Admin: `admin@myschool.edu` / `admin123`
- Student 1: `student1@myschool.edu` / `password123`
- Student 2: `student2@myschool.edu` / `password123`

### 5. Start Development Server

```bash
npm run dev
```

---

## 📁 Complete File Structure

```
campus-resource-sharing/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx              ✅ Login page
│   │   └── register/page.tsx            ✅ Registration page
│   ├── (dashboard)/
│   │   ├── items/
│   │   │   ├── page.tsx                 ✅ Browse items
│   │   │   ├── add/page.tsx             ✅ Add new item
│   │   │   └── [id]/page.tsx            ✅ Item details
│   │   ├── dashboard/
│   │   │   ├── borrowed/page.tsx        ✅ Borrowed items
│   │   │   └── lent/page.tsx            ✅ Lent items
│   │   ├── projects/
│   │   │   ├── match/page.tsx           ✅ Find collaborators
│   │   │   └── [roomId]/page.tsx        ✅ Project room
│   │   ├── admin/page.tsx               ✅ Admin dashboard
│   │   ├── onboarding/
│   │   │   └── interests/page.tsx       ✅ Interest selection
│   │   └── layout.tsx                   ✅ Dashboard layout
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts   ✅ NextAuth handlers
│   │   │   └── register/route.ts        ✅ User registration
│   │   ├── items/
│   │   │   ├── route.ts                 ✅ List/create items
│   │   │   └── [id]/route.ts            ✅ Item CRUD
│   │   ├── borrow-requests/
│   │   │   ├── route.ts                 ✅ Create request
│   │   │   └── [id]/route.ts            ✅ Update request
│   │   ├── projects/
│   │   │   ├── match/route.ts           ✅ Find matches
│   │   │   └── rooms/
│   │   │       ├── route.ts             ✅ Create room
│   │   │       └── [roomId]/
│   │   │           ├── route.ts         ✅ Room details
│   │   │           └── messages/route.ts ✅ Messages
│   │   ├── user/
│   │   │   ├── interests/route.ts       ✅ Save interests
│   │   │   ├── borrowed/route.ts        ✅ Get borrowed
│   │   │   └── lent/route.ts            ✅ Get lent
│   │   └── admin/
│   │       ├── stats/route.ts           ✅ Admin stats
│   │       ├── reports/route.ts         ✅ Get reports
│   │       └── reports/[id]/route.ts    ✅ Update report
│   ├── layout.tsx                       ✅ Root layout
│   ├── page.tsx                         ✅ Homepage
│   └── globals.css                      ✅ Global styles
├── components/
│   ├── ui/
│   │   ├── button.tsx                   ✅ Button component
│   │   ├── input.tsx                    ✅ Input component
│   │   ├── label.tsx                    ✅ Label component
│   │   ├── card.tsx                     ✅ Card component
│   │   ├── badge.tsx                    ✅ Badge component
│   │   ├── select.tsx                   ✅ Select component
│   │   ├── toast.tsx                    ✅ Toast component
│   │   ├── use-toast.ts                 ✅ Toast hook
│   │   └── toaster.tsx                  ✅ Toaster provider
│   ├── Navbar.tsx                       ✅ Navigation bar
│   ├── ItemCard.tsx                     ✅ Item card
│   └── SessionProvider.tsx              ✅ Auth provider
├── lib/
│   ├── auth.ts                          ✅ NextAuth config
│   ├── prisma.ts                        ✅ Prisma client
│   ├── utils.ts                         ✅ Utility functions
│   ├── matching.ts                      ✅ Jaccard algorithm
│   └── constants.ts                     ✅ App constants
├── prisma/
│   ├── schema.prisma                    ✅ Database schema
│   └── seed.ts                          ✅ Seed script
├── package.json                         ✅ Dependencies
├── tsconfig.json                        ✅ TypeScript config
├── tailwind.config.js                   ✅ Tailwind config
├── next.config.js                       ✅ Next.js config
├── setup.sh                             ✅ Setup script
├── README.md                            ✅ Documentation
└── .env.example                         ✅ Environment template
```

---

## 🎯 Features Implemented

### ✅ Authentication & Onboarding
- [x] Email/password login
- [x] .edu domain validation
- [x] Interest selection (minimum 3)
- [x] Auto-create user on first login

### ✅ Resource Sharing
- [x] Browse items with search/filter
- [x] Create item listings
- [x] Item detail pages
- [x] Request to borrow
- [x] Return items with rating (mandatory)
- [x] Average ratings display

### ✅ Borrow Requests
- [x] Auto-approve for MVP
- [x] Due date tracking (14 days default)
- [x] Overdue warnings
- [x] Return with mandatory review

### ✅ Dashboard
- [x] Borrowed items view
- [x] Lent items view
- [x] Due date countdown
- [x] Rating submission

### ✅ Project Matching
- [x] Jaccard similarity algorithm
- [x] Top 10 matches
- [x] Interest-based matching
- [x] Similarity percentage display

### ✅ Project Rooms
- [x] Create collaboration rooms
- [x] Real-time chat (polling every 5s)
- [x] Member management
- [x] 30-day auto-expiry
- [x] Message history

### ✅ Admin Features
- [x] Admin dashboard
- [x] Platform statistics
- [x] Reports management
- [x] Dismiss reports

### ✅ UI/UX
- [x] Responsive design
- [x] Mobile-friendly
- [x] Toast notifications
- [x] Loading states
- [x] Error messages
- [x] ARIA labels

---

## 🔧 Available Commands

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Database
npm run db:push      # Push schema changes
npm run db:studio    # Open Prisma Studio GUI
npm run db:seed      # Seed database

# Production
npm run build        # Build for production
npm start            # Start production server

# Maintenance
npm run lint         # Run ESLint
```

---

## 🗄️ Database Schema

The application uses **Prisma ORM** with **SQLite** for development.

**Models:**
- `User` - User accounts with authentication
- `UserInterest` - User interests for matching
- `Item` - Resource listings
- `BorrowRequest` - Borrow transactions
- `Review` - Item ratings and reviews
- `ProjectRoom` - Collaboration spaces
- `ProjectRoomMember` - Room membership
- `Message` - Room messages
- `Report` - Moderation reports

**View your database:**
```bash
npm run db:studio
```

---

## 🌐 Testing the Application

### 1. Register a New Account

Visit http://localhost:3000/register

- Use an email ending in `.edu` or `@myschool.edu`
- Example: `john@stanford.edu`

### 2. Select Interests

After registration, you'll be prompted to select at least 3 interests.

### 3. Browse Items

Navigate to `/items` to see available items.

### 4. Create an Item

Click "List Item" to add a new resource.

### 5. Borrow an Item

View an item and click "Request to Borrow".

### 6. Find Collaborators

Go to `/projects/match` to see matched users based on interests.

### 7. Create a Project Room

Invite someone to collaborate - this creates a real-time chat room.

### 8. Admin Access

Login with `admin@myschool.edu` / `admin123` to access the admin dashboard.

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Add Environment Variables**
   ```
   DATABASE_URL=<your-postgresql-url>
   NEXTAUTH_SECRET=<your-secret>
   NEXTAUTH_URL=<your-vercel-url>
   ```

4. **Deploy!**

### PostgreSQL for Production

Update `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Then run:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

---

## 🔒 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT-based sessions
- ✅ Email domain validation
- ✅ Protected API routes
- ✅ Input validation with Zod
- ✅ SQL injection protection (Prisma)

---

## 📚 Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI
- **Database:** Prisma + SQLite/PostgreSQL
- **Authentication:** NextAuth.js v4
- **Validation:** Zod
- **Icons:** Lucide React

---

## 🐛 Troubleshooting

### Database Issues

```bash
# Reset database
rm prisma/dev.db
npx prisma db push
npm run db:seed
```

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### Missing Dependencies

```bash
rm -rf node_modules package-lock.json
npm install
```

### Prisma Issues

```bash
npx prisma generate
npx prisma db push --force-reset
```

---

## 📝 Notes

- The application uses **polling** for real-time chat (5-second intervals)
- For production, consider implementing WebSockets
- Image uploads are via URL only (Cloudinary integration ready)
- Borrow requests are auto-approved for MVP simplicity
- Email notifications are simulated (console.log)

---

## 🎓 Sample Test Workflow

1. **Register** as `alice@stanford.edu`
2. **Select interests**: Python, AI, Web Dev
3. **Register** another account as `bob@mit.edu`
4. **Select interests**: Python, AI, Data Science
5. **Login as Alice** → Create an item (e.g., "Algorithms Textbook")
6. **Login as Bob** → Browse items → Borrow Alice's book
7. **Login as Bob** → Projects → See Alice as a match (66% similarity)
8. **Invite Alice** to a project room
9. **Chat** in the project room
10. **Return the book** with a 5-star rating

---

## 🤝 Support

For issues or questions:
- Check the README.md in the project
- Review the code comments
- Check Prisma Studio for database state

---

## 📄 License

MIT License - Feel free to use for educational purposes.

---

**Congratulations! You now have a fully functional Campus Resource Sharing platform! 🚀**
