#!/bin/bash
# Bash script to run all services
# Run this script from the root directory

echo "Starting Healthcare System Services..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "Vercel CLI not found. Installing..."
    npm install -g vercel
fi

# Start Auth Service
echo ""
echo "Starting Auth Service on port 4001..."
cd auth-service
npm run dev &
AUTH_PID=$!
cd ..

sleep 2

# Start Appointment Service
echo "Starting Appointment Service on port 4002..."
cd appointment-service
npm run dev &
APPT_PID=$!
cd ..

sleep 2

# Start Notification Service
echo "Starting Notification Service on port 4003..."
cd notification-service
npm run dev &
NOTIF_PID=$!
cd ..

sleep 2

# Start Client
echo "Starting Client on port 3000..."
cd client
npm run dev &
CLIENT_PID=$!
cd ..

echo ""
echo "All services starting!"
echo "Frontend: http://localhost:3000"
echo "Auth Service: http://localhost:4001"
echo "Appointment Service: http://localhost:4002"
echo "Notification Service: http://localhost:4003"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for all processes
wait

