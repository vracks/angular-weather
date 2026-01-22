# Quick Start Guide

Get the Angular Weather App running in 5 minutes!

## Prerequisites Check

```bash
# Check Java version (need 17+)
java -version

# Check Node.js version (need 18+)
node -v

# Check npm version
npm -v
```

If any are missing, install them first (see README.md).

## Step 1: Get OpenWeatherMap API Key

1. Go to https://openweathermap.org/api
2. Click "Sign Up" (it's free!)
3. Verify your email
4. Go to API Keys section in your account
5. Copy your API key

## Step 2: Configure API Key

Edit `backend/src/main/resources/application.properties`:

```properties
openweathermap.api.key=YOUR_API_KEY_HERE
```

Replace `YOUR_API_KEY_HERE` with your actual key.

## Step 3: Build & Run

### Option A: Production Mode (Single JAR)

```bash
# Windows
gradlew.bat build
java -jar backend/build/libs/backend-1.0.0.jar

# Linux/Mac
./gradlew build
java -jar backend/build/libs/backend-1.0.0.jar
```

Open: http://localhost:8080

### Option B: Development Mode (Hot Reload)

**Terminal 1 - Backend:**
```bash
# Windows
set SPRING_PROFILE=local
gradlew.bat :backend:bootRun

# Linux/Mac
export SPRING_PROFILE=local
./gradlew :backend:bootRun
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm start
```

Open: http://localhost:4200

## Step 4: Use the App

1. Enter a city name (e.g., "London", "Tokyo", "New York")
2. Click "Search"
3. View current weather and 5-day forecast

## Common Issues

**"API key not valid"**
- Wait 10-15 minutes after creating your account for the key to activate
- Double-check you copied the entire key

**Port 8080 already in use**
- Change `server.port=8081` in `application.properties`

**Build fails**
- Run `gradlew.bat clean` first
- Delete `frontend/node_modules` and try again

**CORS errors in development**
- Make sure you set `SPRING_PROFILE=local` when running backend
- Make sure Angular dev server is proxying to correct backend port

## Next Steps

- Read the full README.md for detailed documentation
- Explore the code structure in IMPLEMENTATION_PLAN.md
- Customize the UI styling in component files
- Add new features!

Enjoy your weather app! ☀️🌧️⛈️
