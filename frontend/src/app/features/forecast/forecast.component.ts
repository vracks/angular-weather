import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherForecast } from '../../core/models/weather.model';
import { WeatherService } from '../../core/services/weather.service';

@Component({
  selector: 'app-forecast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="forecast-container" *ngIf="forecast">
      <h3>5-Day Forecast</h3>
      <div class="forecast-grid">
        <div class="forecast-card" *ngFor="let day of forecast.forecast">
          <div class="forecast-date">
            {{ formatDate(day.date) }}
          </div>
          <img
            [src]="getWeatherIconUrl(day.icon)"
            [alt]="day.description"
            class="forecast-icon"
          />
          <div class="forecast-description">
            {{ day.description | titlecase }}
          </div>
          <div class="forecast-temps">
            <span class="temp-max">{{ day.tempMax | number:'1.0-0' }}°</span>
            <span class="temp-min">{{ day.tempMin | number:'1.0-0' }}°</span>
          </div>
          <div class="forecast-details">
            <div class="forecast-detail">
              <span class="icon">💧</span>
              <span>{{ day.humidity }}%</span>
            </div>
            <div class="forecast-detail">
              <span class="icon">💨</span>
              <span>{{ day.windSpeed | number:'1.1-1' }} {{ getWindSpeedUnit() }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .forecast-container {
      background: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    h3 {
      margin: 0 0 1.5rem 0;
      color: #333;
      font-size: 1.5rem;
    }

    .forecast-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
    }

    .forecast-card {
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      border-radius: 10px;
      padding: 1rem;
      text-align: center;
      transition: transform 0.2s;
    }

    .forecast-card:hover {
      transform: translateY(-5px);
    }

    .forecast-date {
      font-weight: 600;
      color: #333;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
    }

    .forecast-icon {
      width: 60px;
      height: 60px;
      margin: 0.5rem 0;
    }

    .forecast-description {
      font-size: 0.85rem;
      color: #666;
      margin-bottom: 0.75rem;
      min-height: 2.5rem;
    }

    .forecast-temps {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 0.75rem;
      font-size: 1.1rem;
    }

    .temp-max {
      color: #e74c3c;
      font-weight: 600;
    }

    .temp-min {
      color: #3498db;
      font-weight: 600;
    }

    .forecast-details {
      display: flex;
      justify-content: space-around;
      font-size: 0.8rem;
      color: #666;
      padding-top: 0.75rem;
      border-top: 1px solid rgba(0, 0, 0, 0.1);
    }

    .forecast-detail {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .icon {
      font-size: 1rem;
    }

    @media (max-width: 600px) {
      .forecast-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ForecastComponent {
  @Input() forecast: WeatherForecast | null = null;
  @Input() temperatureUnit: 'metric' | 'imperial' = 'metric';

  constructor(private weatherService: WeatherService) {}

  getWeatherIconUrl(icon: string): string {
    return this.weatherService.getWeatherIconUrl(icon);
  }

  getWindSpeedUnit(): string {
    return this.temperatureUnit === 'metric' ? 'm/s' : 'mph';
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }
  }
}
