# Healthcare System - Monorepo

A Next.js monorepo healthcare appointment system with 3 microservices:
- **Client** (Next.js frontend)
- **Auth Service** (Authentication & Authorization)
- **Appointment Service** (Appointment management with Kafka events)
- **Notification Service** (Kafka consumer with Redis caching)

## Architecture

```
┌─────────────┐
│   Client    │  Next.js (Port 3000)
│  (Frontend) │
└──────┬──────┘
       │
       ├───► Auth Service (Port 4001)
       ├───► Appointment Service (Port 4002) ──► Kafka ──► Notification Service (Port 4003)
       └───► Notification Service (Port 4003)
```

## Prerequisites

- **Node.js** 18+ and npm
- **MongoDB** (Atlas or local instance)
- **Kafka/Redpanda** (Cloud or local instance) - Optional for basic functionality
- **Redis/Upstash** (Cloud or local instance) - Optional, falls back to MongoDB
- **Vercel CLI** (for microservices) - Install with: `npm i -g vercel`

## Quick Start

### 1. Install Dependencies

Install dependencies for all services:

```bash
# Install client dependencies
cd client
npm install

# Install auth-service dependencies
cd ../auth-service
npm install

# Install appointment-service dependencies
cd ../appointment-service
npm install

# Install notification-service dependencies
cd ../notification-service
npm install

cd ..
```

### 2. Set Up Environment Variables

Create `.env` files in each service directory:

#### `auth-service/.env`
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
```

#### `appointment-service/.env`
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
KAFKA_BROKERS=seed-xxxxx.cloud.redpanda.com:9092
KAFKA_USERNAME=your_username
KAFKA_PASSWORD=your_password
KAFKA_SASL_MECHANISM=scram-sha-256
NODE_ENV=development
```

#### `notification-service/.env`
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare_db
KAFKA_BROKERS=seed-xxxxx.cloud.redpanda.com:9092
KAFKA_USERNAME=your_username
KAFKA_PASSWORD=your_password
KAFKA_SASL_MECHANISM=scram-sha-256
UPSTASH_REDIS_URL=rediss://default:password@host.upstash.io:port
NODE_ENV=development
```

#### `client/.env.local` (Optional - defaults work for local dev)
```env
NEXT_PUBLIC_AUTH_URL=http://localhost:4001
NEXT_PUBLIC_APPOINTMENT_URL=http://localhost:4002
NEXT_PUBLIC_NOTIFICATION_URL=http://localhost:4003
```

### 3. Run the Services

You need to run all 4 services simultaneously. Open 4 terminal windows:

#### Terminal 1 - Auth Service
```bash
cd auth-service
npm run dev
# Runs on http://localhost:4001
```

#### Terminal 2 - Appointment Service
```bash
cd appointment-service
npm run dev
# Runs on http://localhost:4002
```

#### Terminal 3 - Notification Service
```bash
cd notification-service
npm run dev
# Runs on http://localhost:4003
```

#### Terminal 4 - Client (Next.js)
```bash
cd client
npm run dev
# Runs on http://localhost:3000
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Auth Service**: http://localhost:4001/api/health
- **Appointment Service**: http://localhost:4002/api/health
- **Notification Service**: http://localhost:4003/api/health

## Alternative: Run Services Directly (Without Vercel)

If you don't want to use Vercel CLI, you can run services directly with Node.js:

```bash
# Auth Service
cd auth-service
node api/index.js

# Appointment Service
cd appointment-service
node api/index.js

# Notification Service
cd notification-service
node api/index.js
```

## Features

### Client (Next.js)
- User registration and login
- Patient dashboard (create appointments, view status)
- Doctor dashboard (view all appointments, approve/reject)
- Real-time notifications
- Responsive UI with Tailwind CSS

### Auth Service
- User registration (doctor/patient roles)
- JWT-based authentication
- HttpOnly cookie sessions
- Password hashing with bcrypt

### Appointment Service
- Create, read, update appointments
- Role-based access control
- Kafka event production
- Doctor listing

### Notification Service
- Kafka event consumption
- Redis caching for fast access
- MongoDB for permanent storage
- Event handlers for appointment events

## Development Notes

### Kafka & Redis (Optional)
- The system works without Kafka/Redis, but notifications won't be real-time
- Kafka errors are non-blocking - services continue to work
- Redis falls back to MongoDB if unavailable

### Database
- All services use the same MongoDB database
- Each service has its own collections/models

### Authentication
- JWT tokens stored in HttpOnly cookies
- Middleware protects dashboard routes
- Token expires in 24 hours

## Troubleshooting

### Services won't start
- Check if ports 3000, 4001, 4002, 4003 are available
- Verify MongoDB connection string
- Ensure all dependencies are installed

### Kafka connection errors
- These are non-blocking - services will still work
- Check Kafka broker URLs and credentials
- Notification sync may fail, but appointments will still be created

### Redis connection errors
- Falls back to MongoDB automatically
- Notifications will still work, just slower

### CORS errors
- Services are configured to allow all origins in development
- Check that service URLs match in `client/next.config.js`

## Project Structure

```
healthcare-system/
├── client/                 # Next.js frontend
│   ├── app/               # App router pages
│   ├── components/         # UI components
│   └── lib/               # API client
├── auth-service/          # Authentication microservice
│   ├── api/               # Express routes
│   ├── models/            # Mongoose models
│   └── middleware/        # Auth middleware
├── appointment-service/   # Appointment microservice
│   ├── api/               # Express routes
│   ├── models/            # Mongoose models
│   └── kafka/             # Kafka producer
└── notification-service/   # Notification microservice
    ├── api/               # Express routes
    ├── models/            # Mongoose models
    ├── kafka/             # Kafka consumer
    └── redis/             # Redis client
```

## License

MIT

