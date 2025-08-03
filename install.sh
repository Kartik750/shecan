#!/bin/bash

# Intern Dashboard Setup Script for Linux/macOS
# This script installs dependencies and starts both servers

echo "🚀 Intern Dashboard Setup Script"
echo "================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if Node.js is installed
print_info "Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node --version)
print_status "Node.js version: $NODE_VERSION"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm."
    exit 1
fi

NPM_VERSION=$(npm --version)
print_status "npm version: $NPM_VERSION"

echo ""
print_info "Installing backend dependencies..."
cd backend

if npm install; then
    print_status "Backend dependencies installed successfully!"
else
    print_error "Failed to install backend dependencies!"
    exit 1
fi

echo ""
print_info "Installing frontend dependencies..."
cd ../frontend

if npm install; then
    print_status "Frontend dependencies installed successfully!"
else
    print_error "Failed to install frontend dependencies!"
    exit 1
fi

cd ..

echo ""
print_status "Setup completed successfully!"
echo ""
print_info "To start the application:"
echo "1. Backend: cd backend && npm run dev"
echo "2. Frontend: cd frontend && npm start"
echo ""
print_info "Or use the automated starter:"
echo "./start-servers.sh"
echo ""

# Ask if user wants to start servers now
read -p "Do you want to start the servers now? (y/n): " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    print_info "Starting backend server..."
    cd backend
    npm run dev &
    BACKEND_PID=$!
    
    echo ""
    print_info "Waiting 3 seconds for backend to start..."
    sleep 3
    
    print_info "Starting frontend server..."
    cd ../frontend
    npm start &
    FRONTEND_PID=$!
    
    echo ""
    print_status "Both servers are starting!"
    print_info "Backend: http://localhost:5000"
    print_info "Frontend: http://localhost:3000"
    echo ""
    print_warning "Press Ctrl+C to stop both servers"
    
    # Wait for user interrupt
    trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
    wait
fi

print_status "Setup script completed!"
