# Setup Guide

## Step 1: Install Dependencies

Run this command to install all dependencies:

```powershell
# Install client dependencies
cd client
npm install
cd ..

# Install auth-service dependencies
cd auth-service
npm install
cd ..

# Install appointment-service dependencies
cd appointment-service
npm install
cd ..

# Install notification-service dependencies
cd notification-service
npm install
cd ..
```

Or use the automated script:
```powershell
.\setup.ps1
```

## Step 2: Install Vercel CLI (for microservices)

```powershell
npm install -g vercel
```

## Step 3: Set Up Environment Variables

Create `.env` files in each service directory. Copy the examples below:

### `auth-service/.env`
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
```

### `appointment-service/.env`
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
KAFKA_BROKERS=seed-xxxxx.cloud.redpanda.com:9092
KAFKA_USERNAME=your_username
KAFKA_PASSWORD=your_password
KAFKA_SASL_MECHANISM=scram-sha-256
NODE_ENV=development
```

### `notification-service/.env`
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare_db
KAFKA_BROKERS=seed-xxxxx.cloud.redpanda.com:9092
KAFKA_USERNAME=your_username
KAFKA_PASSWORD=your_password
KAFKA_SASL_MECHANISM=scram-sha-256
UPSTASH_REDIS_URL=rediss://default:password@host.upstash.io:port
NODE_ENV=development
```

**Note:** Kafka and Redis are optional. The services will work without them, but notifications may not be real-time.

## Step 4: Run the Services

### Option A: Use the Run Script (Easiest)

```powershell
.\run-all.ps1
```

This will open 4 separate terminal windows, one for each service.

### Option B: Manual (4 Terminal Windows)

**Terminal 1 - Auth Service:**
```powershell
cd auth-service
npm run dev
```

**Terminal 2 - Appointment Service:**
```powershell
cd appointment-service
npm run dev
```

**Terminal 3 - Notification Service:**
```powershell
cd notification-service
npm run dev
```

**Terminal 4 - Client:**
```powershell
cd client
npm run dev
```

## Step 5: Access the Application

- **Frontend**: http://localhost:3000
- **Auth Service Health**: http://localhost:4001/api/health
- **Appointment Service Health**: http://localhost:4002/api/health
- **Notification Service Health**: http://localhost:4003/api/health

## Testing the Application

1. Go to http://localhost:3000
2. Register a new user (choose "patient" or "doctor" role)
3. Login with your credentials
4. If you're a patient, create an appointment
5. If you're a doctor, view and approve/reject appointments

## Troubleshooting

### Port Already in Use
If a port is already in use, you can change it:
- Auth Service: Change port in `auth-service/package.json` script or set `PORT=4001` in `.env`
- Appointment Service: Change port in `appointment-service/package.json` script
- Notification Service: Change port in `notification-service/package.json` script
- Client: Change port by running `npm run dev -- -p 3001`

### MongoDB Connection Error
- Verify your MongoDB connection string
- Ensure your IP is whitelisted in MongoDB Atlas (if using Atlas)
- Check that the database name is correct

### Vercel CLI Not Found
- Install it globally: `npm install -g vercel`
- Or run services directly with Node.js: `node api/index.js` (from each service directory)

### Kafka/Redis Errors
- These are non-blocking - the services will continue to work
- Notifications may not be real-time, but appointments will still be created
- You can ignore these errors for basic functionality

