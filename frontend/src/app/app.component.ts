import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';
import { WeatherService } from './core/services/weather.service';
import { CurrentWeather, WeatherForecast } from './core/models/weather.model';
import { WeatherSearchComponent } from './features/weather-search/weather-search.component';
import { CurrentWeatherComponent } from './features/current-weather/current-weather.component';
import { ForecastComponent } from './features/forecast/forecast.component';
import { LoadingSpinnerComponent } from './shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    WeatherSearchComponent,
    CurrentWeatherComponent,
    ForecastComponent,
    LoadingSpinnerComponent
  ],
  template: `
    <div class="app-container">
      <app-weather-search
        (searchCity)="onCitySearch($event)"
        [temperatureUnit]="temperatureUnit"
        (unitChange)="onUnitChange($event)">
      </app-weather-search>

      <div class="error-message" *ngIf="errorMessage">
        <p>{{ errorMessage }}</p>
      </div>

      <app-loading-spinner *ngIf="loading"></app-loading-spinner>

      <div class="weather-content" *ngIf="!loading && !errorMessage">
        <app-current-weather
          [weather]="currentWeather"
          [temperatureUnit]="temperatureUnit">
        </app-current-weather>
        <app-forecast
          [forecast]="forecast"
          [temperatureUnit]="temperatureUnit">
        </app-forecast>
      </div>
    </div>
  `,
  styles: [`
    .app-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
      min-height: 100vh;
      background: linear-gradient(to bottom, #e0f7fa 0%, #ffffff 100%);
    }

    .error-message {
      background-color: #ffebee;
      color: #c62828;
      padding: 1rem;
      border-radius: 5px;
      margin-bottom: 1rem;
      text-align: center;
      border-left: 4px solid #c62828;
    }

    .error-message p {
      margin: 0;
    }

    .weather-content {
      animation: fadeIn 0.5s;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 768px) {
      .app-container {
        padding: 1rem;
      }
    }
  `]
})
export class AppComponent {
  currentWeather: CurrentWeather | null = null;
  forecast: WeatherForecast | null = null;
  loading = false;
  errorMessage = '';
  temperatureUnit: 'metric' | 'imperial' = 'metric';
  private currentCity: string = '';

  constructor(private weatherService: WeatherService) {
    // Load saved preference from localStorage
    const savedUnit = localStorage.getItem('temperatureUnit');
    if (savedUnit === 'metric' || savedUnit === 'imperial') {
      this.temperatureUnit = savedUnit;
    }
  }

  onCitySearch(city: string): void {
    this.currentCity = city;
    this.fetchWeatherData(city, this.temperatureUnit);
  }

  onUnitChange(unit: 'metric' | 'imperial'): void {
    this.temperatureUnit = unit;
    // Save preference to localStorage
    localStorage.setItem('temperatureUnit', unit);

    // Refetch data if we have a current city
    if (this.currentCity) {
      this.fetchWeatherData(this.currentCity, unit);
    }
  }

  private fetchWeatherData(city: string, unit: 'metric' | 'imperial'): void {
    this.loading = true;
    this.errorMessage = '';
    this.currentWeather = null;
    this.forecast = null;

    forkJoin({
      current: this.weatherService.getCurrentWeather(city, unit),
      forecast: this.weatherService.getForecast(city, unit)
    }).subscribe({
      next: (result) => {
        this.currentWeather = result.current;
        this.forecast = result.forecast;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'An error occurred while fetching weather data.';
        this.loading = false;
      }
    });
  }
}
