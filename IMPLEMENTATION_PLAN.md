# Angular Weather App - Implementation Plan

## Project Overview
Build a modern Spring Boot + Angular 17+ weather application in a monorepo structure. The app will fetch weather data from OpenWeatherMap API and display current conditions and forecasts.

## Architecture Decision

### Monorepo Structure
Based on research, I'll use a **Gradle-based multi-module monorepo** with separate backend and frontend modules:

```
angular-weather/
├── backend/                    # Spring Boot module
│   ├── src/main/java/
│   ├── src/main/resources/
│   └── build.gradle
├── frontend/                   # Angular 17+ module
│   ├── src/
│   ├── package.json
│   ├── angular.json
│   └── build.gradle
├── build.gradle               # Root build file
├── settings.gradle            # Module configuration
└── gradlew / gradlew.bat     # Gradle wrapper
```

**Rationale:** This structure provides clean separation of concerns while enabling:
- Single command build for both frontend and backend
- Angular build output packaged into Spring Boot JAR
- Independent development (Angular dev server + Spring Boot)
- Unified Docker container deployment

## Implementation Steps

### Phase 1: Project Structure Setup

1. **Initialize Gradle Monorepo**
   - Create root `build.gradle` and `settings.gradle`
   - Configure multi-module build with `backend` and `frontend` modules
   - Add Gradle wrapper

2. **Setup Spring Boot Backend Module**
   - Initialize Spring Boot 3.x project in `backend/`
   - Add dependencies: Spring Web, Spring Boot DevTools
   - Configure `backend/build.gradle` with:
     - Spring Boot plugin
     - Task to copy Angular build output to `src/main/resources/static`
     - JAR packaging configuration

3. **Setup Angular Frontend Module**
   - Initialize Angular 17+ project in `frontend/` with standalone components
   - Configure `frontend/build.gradle` with:
     - `com.github.node-gradle.node` plugin for npm integration
     - Tasks for `npm install`, `npm run build`, `npm start`
     - Task to build Angular and output to `dist/`
   - Update `angular.json` to output to `dist/frontend`

### Phase 2: Backend Development

4. **Create Spring Boot Infrastructure**
   - Main application class with `@SpringBootApplication`
   - CORS configuration for local development (`@Profile("local")`)
   - Forward controller to route all non-API requests to Angular

5. **Weather API Integration**
   - Create REST controller (`/api/weather/*`)
   - Service layer to call OpenWeatherMap API
   - DTOs for weather data response
   - Error handling and validation
   - API endpoints:
     - `GET /api/weather/current?city={city}` - Current weather
     - `GET /api/weather/forecast?city={city}` - 5-day forecast

6. **Configuration Management**
   - `application.properties` / `application.yml` for OpenWeatherMap API key
   - Profiles: `local`, `prod`
   - Environment variable support for API key

### Phase 3: Frontend Development (Angular 17+ with Standalone Components)

7. **Angular App Structure**
   ```
   frontend/src/app/
   ├── core/
   │   ├── services/
   │   │   └── weather.service.ts
   │   └── models/
   │       └── weather.model.ts
   ├── features/
   │   ├── weather-search/
   │   │   └── weather-search.component.ts
   │   ├── current-weather/
   │   │   └── current-weather.component.ts
   │   └── forecast/
   │       └── forecast.component.ts
   ├── shared/
   │   └── components/
   │       └── loading-spinner/
   ├── app.component.ts          # Root standalone component
   ├── app.config.ts             # App configuration
   └── app.routes.ts             # Route configuration
   ```

8. **Core Services**
   - `WeatherService`: HttpClient integration with backend API
   - RxJS observables for async data handling
   - Error handling and retry logic

9. **Weather Models**
   - TypeScript interfaces for:
     - Current weather data
     - Forecast data
     - Location information

10. **Feature Components (All Standalone)**
    - **Weather Search Component:**
      - Input field for city name
      - Search button
      - Form validation

    - **Current Weather Component:**
      - Display temperature, condition, humidity, wind speed
      - Weather icon
      - Loading state
      - Error handling

    - **Forecast Component:**
      - 5-day forecast cards
      - Daily high/low temperatures
      - Weather conditions per day

11. **Styling**
    - Responsive design (mobile-first)
    - CSS/SCSS for component styling
    - Weather icons (from OpenWeatherMap or custom)

### Phase 4: Integration & Build

12. **Build Pipeline Integration**
    - Configure `backend/build.gradle` to depend on `frontend:build`
    - Task to copy `frontend/dist/` to `backend/src/main/resources/static/`
    - Single JAR output containing both backend and frontend

13. **Development Workflow**
    - Angular dev server on `http://localhost:4200`
    - Spring Boot on `http://localhost:8080`
    - Proxy configuration in `angular.json` to forward `/api/*` to backend

### Phase 5: Testing & Documentation

14. **Testing**
    - Angular component tests (Jasmine/Karma or Jest)
    - Spring Boot unit tests for services
    - Integration tests for API endpoints

15. **Documentation**
    - README.md with:
      - Setup instructions
      - How to get OpenWeatherMap API key
      - Development commands
      - Build and run instructions
    - API documentation (Swagger/OpenAPI optional)

## Technology Stack

### Backend
- **Framework:** Spring Boot 3.x
- **Build Tool:** Gradle 8.x
- **Java Version:** Java 17+
- **Dependencies:**
  - Spring Web
  - Spring Boot DevTools
  - Lombok (optional)
  - RestTemplate/WebClient for external API calls

### Frontend
- **Framework:** Angular 17+
- **Architecture:** Standalone Components (no NgModules)
- **Build Tool:** Angular CLI + Gradle integration
- **Key Features:**
  - Signals (if needed for state)
  - HttpClient for API calls
  - RxJS for reactive programming
  - Standalone components throughout

### External API
- **Weather Data:** OpenWeatherMap API
  - Current Weather API
  - 5 Day / 3 Hour Forecast API

## Key Features

1. **Search Weather by City**
   - User enters city name
   - Fetches current weather and forecast

2. **Current Weather Display**
   - Temperature (°C/°F toggle optional)
   - Weather description
   - Humidity, wind speed
   - Weather icon

3. **5-Day Forecast**
   - Daily weather cards
   - High/Low temperatures
   - Weather conditions

4. **Error Handling**
   - Invalid city names
   - API failures
   - Network errors
   - User-friendly error messages

5. **Loading States**
   - Spinners during API calls
   - Smooth transitions

## Build Commands

```bash
# Development
./gradlew :backend:bootRun          # Run Spring Boot backend
cd frontend && npm start             # Run Angular dev server

# Production Build
./gradlew build                      # Build everything (frontend + backend)
java -jar backend/build/libs/backend.jar  # Run packaged application

# Frontend only
./gradlew :frontend:build           # Build Angular app

# Backend only
./gradlew :backend:build            # Build Spring Boot (includes frontend)
```

## Environment Setup Requirements

1. **Java 17+** installed
2. **Node.js 18+** and npm installed
3. **OpenWeatherMap API Key** (free tier)
   - Register at https://openweathermap.org/api
   - Get API key
   - Set in `backend/src/main/resources/application.properties`

## Future Enhancements (Optional)

- Location autocomplete
- Current location detection (geolocation)
- Temperature unit toggle (°C/°F)
- Weather maps
- Historical weather data
- Favorite cities
- Dark mode
- PWA capabilities

## References

This plan is based on best practices from:
- Spring Boot + Angular monorepo patterns
- Angular 17 standalone components architecture
- OpenWeatherMap API integration examples
