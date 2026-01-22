# Temperature Unit Toggle Feature

## Overview
The application now supports switching between Celsius (°C) and Fahrenheit (°F) temperature units with automatic data refresh.

## Features Implemented

### 1. **Backend API Updates**
- **WeatherController.java**: Added optional `unit` parameter to both endpoints
  - Default value: `metric` (Celsius)
  - Accepts: `metric` or `imperial`
  - Example: `/api/weather/current?city=London&unit=imperial`

- **WeatherService.java**: Updated to pass unit parameter to OpenWeatherMap API
  - Leverages OpenWeatherMap's native unit conversion
  - No manual conversion needed - API returns correct values

### 2. **Frontend State Management**
- **AppComponent**: Manages temperature unit state
  - Default: `metric` (Celsius)
  - Persists user preference to `localStorage`
  - Automatically refetches data when unit changes
  - Maintains current city for seamless unit switching

### 3. **UI Toggle Component**
- **WeatherSearchComponent**: Enhanced with temperature toggle buttons
  - Two pill-shaped buttons: °C and °F
  - Active state styling (white background)
  - Hover effects for better UX
  - Positioned above the search box

### 4. **Display Updates**
- **CurrentWeatherComponent**:
  - Dynamic temperature unit symbol (°C or °F)
  - Dynamic wind speed unit (m/s or mph)
  - "Feels Like" temperature uses correct unit

- **ForecastComponent**:
  - Forecast temperatures display in selected unit
  - Wind speed uses correct unit (m/s or mph)

### 5. **User Experience**
- **Instant Updates**: Clicking toggle immediately fetches new data
- **Persistence**: Preference saved to browser localStorage
- **Auto-restore**: Selected unit remembered on page reload
- **Smooth Transitions**: Loading states during unit change
- **Error Handling**: Maintains error states during unit changes

## Technical Implementation

### Data Flow
```
User clicks °C/°F toggle
    ↓
WeatherSearchComponent emits unitChange event
    ↓
AppComponent updates temperatureUnit state
    ↓
Saves preference to localStorage
    ↓
If city is loaded, refetches data with new unit
    ↓
WeatherService calls backend with unit parameter
    ↓
Backend calls OpenWeatherMap API with correct units
    ↓
Display components show data in selected unit
```

### API Request Examples

**Celsius (metric):**
```
GET /api/weather/current?city=London&unit=metric
GET /api/weather/forecast?city=London&unit=metric
```

**Fahrenheit (imperial):**
```
GET /api/weather/current?city=London&unit=imperial
GET /api/weather/forecast?city=London&unit=imperial
```

### Unit Conversions (Handled by OpenWeatherMap API)

**Temperature:**
- Metric: Celsius (°C)
- Imperial: Fahrenheit (°F)

**Wind Speed:**
- Metric: meters/second (m/s)
- Imperial: miles/hour (mph)

**Note**: Humidity remains in % for both units

## Files Modified

### Backend
1. `backend/src/main/java/com/weather/backend/controller/WeatherController.java`
   - Added `unit` parameter to `getCurrentWeather()`
   - Added `unit` parameter to `getForecast()`

2. `backend/src/main/java/com/weather/backend/service/WeatherService.java`
   - Updated `getCurrentWeather()` to accept and use unit parameter
   - Updated `getForecast()` to accept and use unit parameter

### Frontend
3. `frontend/src/app/core/services/weather.service.ts`
   - Added `unit` parameter to `getCurrentWeather()` method
   - Added `unit` parameter to `getForecast()` method

4. `frontend/src/app/app.component.ts`
   - Added `temperatureUnit` state property
   - Added `onUnitChange()` method
   - Implemented localStorage persistence
   - Refactored weather fetching into `fetchWeatherData()` method

5. `frontend/src/app/features/weather-search/weather-search.component.ts`
   - Added `temperatureUnit` input property
   - Added `unitChange` output event
   - Added toggle button UI with active state styling
   - Added `onUnitToggle()` method

6. `frontend/src/app/features/current-weather/current-weather.component.ts`
   - Added `temperatureUnit` input property
   - Added `getUnitSymbol()` method
   - Added `getWindSpeedUnit()` method
   - Updated template to use dynamic units

7. `frontend/src/app/features/forecast/forecast.component.ts`
   - Added `temperatureUnit` input property
   - Added `getWindSpeedUnit()` method
   - Updated template to use dynamic wind speed unit

## Testing

### Manual Testing Steps
1. Open the application
2. Search for a city (e.g., "London")
3. Click the °F button
   - Verify temperatures update to Fahrenheit
   - Verify wind speed changes to mph
4. Click the °C button
   - Verify temperatures update to Celsius
   - Verify wind speed changes to m/s
5. Reload the page
   - Verify the last selected unit is restored
6. Search for a different city
   - Verify it uses the currently selected unit

### Edge Cases Handled
- Default to Celsius if no localStorage value exists
- Graceful handling when no city is selected (toggle works without error)
- Loading state shown during unit change refetch
- Error states maintained appropriately

## Future Enhancements (Optional)
- Animated transitions when temperature values change
- Conversion tooltip showing both units simultaneously
- Additional units (Kelvin for scientific use)
- Pressure unit conversion (hPa, inHg, mmHg)
- Remember last searched city in localStorage

## Browser Compatibility
- Uses localStorage (supported in all modern browsers)
- No special polyfills required
- Works in Chrome, Firefox, Safari, Edge

## Performance
- Minimal overhead: Single API call per unit change
- localStorage writes are fast and non-blocking
- No client-side temperature conversion calculations needed
