#!/bin/bash

echo "======================================================================="
echo "  Campus Resource Sharing Platform - Setup Script"
echo "======================================================================="
echo ""
echo "This script will help you set up the complete application."
echo ""

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found: $(node --version)"

# Install dependencies
echo ""
echo "Step 1: Installing dependencies..."
npm install

# Create .env file
if [ ! -f .env ]; then
    echo ""
    echo "Step 2: Creating .env file..."
    cp .env.example .env
    echo "✓ .env file created"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env and update NEXTAUTH_SECRET"
    echo "   Generate a secret with: openssl rand -base64 32"
    echo ""
else
    echo ""
    echo "✓ .env file already exists"
fi

# Setup database
echo ""
echo "Step 3: Setting up database..."
npx prisma generate
npx prisma db push

# Seed database (optional)
echo ""
read -p "Do you want to seed the database with sample data? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    npm run db:seed
    echo "✓ Database seeded"
    echo ""
    echo "Sample accounts created:"
    echo "  Admin: admin@myschool.edu / admin123"
    echo "  Student 1: student1@myschool.edu / password123"
    echo "  Student 2: student2@myschool.edu / password123"
fi

echo ""
echo "======================================================================="
echo "  Setup Complete!"
echo "======================================================================="
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "Then visit: http://localhost:3000"
echo ""
echo "Additional commands:"
echo "  npm run db:studio    # Open Prisma Studio (database GUI)"
echo "  npm run build        # Build for production"
echo "  npm start            # Start production server"
echo ""
echo "Happy coding! 🚀"
echo ""
