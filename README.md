# Angular Weather App

A modern weather forecast application built with Spring Boot 3.x backend and Angular 17+ frontend in a monorepo architecture.

## Features

- **Current Weather Display**: View real-time weather conditions for any city
- **5-Day Forecast**: See weather predictions for the next 5 days
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern Tech Stack**: Built with the latest versions of Spring Boot and Angular
- **Monorepo Architecture**: Single repository with integrated build system

## Technology Stack

### Backend
- Spring Boot 3.2.1
- Java 17
- Gradle 8.5
- OpenWeatherMap API integration

### Frontend
- Angular 17.3
- Standalone Components (no NgModules)
- TypeScript 5.4
- RxJS for reactive programming
- HttpClient for API communication

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Java 17 or higher**
   - Download from: https://adoptium.net/
   - Verify installation: `java -version`

2. **Node.js 18+ and npm**
   - Download from: https://nodejs.org/
   - Verify installation: `node -v` and `npm -v`

3. **OpenWeatherMap API Key**
   - Sign up for free at: https://openweathermap.org/api
   - Get your API key from the dashboard

## Project Structure

```
angular-weather/
├── backend/                      # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/weather/backend/
│   │       ├── WeatherApplication.java
│   │       ├── config/           # CORS and other configurations
│   │       ├── controller/       # REST API and routing
│   │       ├── service/          # Business logic
│   │       ├── model/            # Domain models
│   │       └── dto/              # Data transfer objects
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── static/               # Angular build output (after build)
│   └── build.gradle
├── frontend/                     # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/            # Services and models
│   │   │   ├── features/        # Feature components
│   │   │   └── shared/          # Shared components
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── angular.json
│   ├── package.json
│   └── build.gradle
├── gradle/                       # Gradle wrapper
├── build.gradle                  # Root build configuration
├── settings.gradle               # Module configuration
└── README.md
```

## Setup Instructions

### 1. Clone or Download the Repository

Navigate to the project directory:
```bash
cd angular-weather
```

### 2. Configure OpenWeatherMap API Key

Edit `backend/src/main/resources/application.properties` and replace `your_api_key_here` with your actual API key:

```properties
openweathermap.api.key=your_actual_api_key_here
```

Alternatively, set it as an environment variable:

**Windows (PowerShell):**
```powershell
$env:OPENWEATHER_API_KEY="your_actual_api_key_here"
```

**Windows (Command Prompt):**
```cmd
set OPENWEATHER_API_KEY=your_actual_api_key_here
```

**Linux/Mac:**
```bash
export OPENWEATHER_API_KEY=your_actual_api_key_here
```

### 3. Build the Application

The project uses Gradle with automated Node.js/npm management. Build everything with a single command:

**Windows:**
```bash
gradlew.bat build
```

**Linux/Mac:**
```bash
./gradlew build
```

This will:
1. Download and set up Node.js (if not present)
2. Install Angular dependencies
3. Build the Angular frontend
4. Build the Spring Boot backend
5. Package the Angular app into the Spring Boot JAR

## Running the Application

### Option 1: Run Production Build

After building, run the packaged JAR:

```bash
java -jar backend/build/libs/backend-1.0.0.jar
```

Then open your browser to: **http://localhost:8080**

### Option 2: Development Mode (Recommended for Development)

For development with hot-reload:

**Terminal 1 - Start Spring Boot Backend:**

Windows:
```bash
gradlew.bat :backend:bootRun
```

Linux/Mac:
```bash
./gradlew :backend:bootRun
```

Set the profile to 'local' for CORS support:
```bash
# Windows PowerShell
$env:SPRING_PROFILE="local"
gradlew.bat :backend:bootRun

# Linux/Mac
SPRING_PROFILE=local ./gradlew :backend:bootRun
```

**Terminal 2 - Start Angular Dev Server:**

```bash
cd frontend
npm install    # Only needed first time
npm start
```

Then open your browser to: **http://localhost:4200**

The Angular dev server will proxy API requests to the Spring Boot backend at port 8080.

## Development Workflows

### Backend Development

Run Spring Boot in development mode:
```bash
gradlew.bat :backend:bootRun
```

Backend API will be available at: `http://localhost:8080/api/weather`

### Frontend Development

Start Angular dev server:
```bash
cd frontend
npm start
```

Frontend dev server: `http://localhost:4200`

### Running Tests

**Backend tests:**
```bash
gradlew.bat :backend:test
```

**Frontend tests:**
```bash
cd frontend
npm test
```

## API Endpoints

### GET /api/weather/current
Get current weather for a city

**Query Parameters:**
- `city` (string, required): City name (e.g., "London", "New York")

**Example:**
```
GET http://localhost:8080/api/weather/current?city=London
```

**Response:**
```json
{
  "city": "London",
  "country": "GB",
  "temperature": 15.5,
  "feelsLike": 14.2,
  "description": "partly cloudy",
  "icon": "02d",
  "humidity": 65,
  "windSpeed": 3.5,
  "timestamp": 1705590000
}
```

### GET /api/weather/forecast
Get 5-day weather forecast

**Query Parameters:**
- `city` (string, required): City name

**Example:**
```
GET http://localhost:8080/api/weather/forecast?city=London
```

**Response:**
```json
{
  "city": "London",
  "country": "GB",
  "forecast": [
    {
      "timestamp": 1705590000,
      "date": "2024-01-18",
      "tempMin": 12.5,
      "tempMax": 18.3,
      "description": "clear sky",
      "icon": "01d",
      "humidity": 60,
      "windSpeed": 2.8
    }
    // ... 4 more days
  ]
}
```

## How It Works

### Architecture

1. **Monorepo Structure**: Both frontend and backend live in the same repository with coordinated builds
2. **Development**: Angular runs on port 4200 with proxy to Spring Boot on port 8080
3. **Production**: Angular app is built and copied to Spring Boot's `static/` resources
4. **Routing**: Spring Boot's `AngularForwardController` forwards all non-API requests to Angular's `index.html`

### Build Process

1. Gradle triggers the frontend build task
2. Angular CLI builds the production app to `frontend/dist/frontend/browser`
3. Gradle copies the built files to `backend/src/main/resources/static/`
4. Spring Boot packages everything into a single JAR file

### API Integration

- Frontend uses Angular's `HttpClient` to call backend REST APIs
- Backend fetches data from OpenWeatherMap API
- Spring Boot processes and transforms the data
- Angular displays the weather information with responsive UI

## Troubleshooting

### Port Already in Use

If port 8080 or 4200 is already in use:

**Backend (8080):**
Edit `backend/src/main/resources/application.properties`:
```properties
server.port=8081
```

**Frontend (4200):**
Run with custom port:
```bash
ng serve --port 4201
```

Update proxy configuration in `frontend/src/proxy.conf.json` if needed.

### API Key Issues

**Error: "Failed to fetch weather data"**
- Verify your API key is correct
- Ensure API key is activated (can take a few hours after signup)
- Check that you haven't exceeded the free tier limit (60 calls/minute, 1,000,000 calls/month)

### Build Failures

**Gradle build fails:**
- Ensure Java 17+ is installed: `java -version`
- Clear Gradle cache: `gradlew.bat clean`

**npm install fails:**
- Delete `frontend/node_modules` and `frontend/package-lock.json`
- Run `npm install` again

### CORS Errors in Development

Ensure you're running Spring Boot with the `local` profile:
```bash
$env:SPRING_PROFILE="local"
gradlew.bat :backend:bootRun
```

## Future Enhancements

- Location autocomplete
- Geolocation support (auto-detect user's city)
- Temperature unit toggle (Celsius/Fahrenheit)
- Weather maps and radar
- Historical weather data
- Favorite cities list
- Dark mode theme
- Progressive Web App (PWA) features

## License

This project is open source and available for educational purposes.

## Credits

- Weather data powered by [OpenWeatherMap API](https://openweathermap.org/)
- Built with [Spring Boot](https://spring.io/projects/spring-boot) and [Angular](https://angular.dev/)
