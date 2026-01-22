import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrentWeather } from '../../core/models/weather.model';
import { WeatherService } from '../../core/services/weather.service';

@Component({
  selector: 'app-current-weather',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="current-weather" *ngIf="weather">
      <div class="location">
        <h2>{{ weather.city }}, {{ weather.country }}</h2>
      </div>

      <div class="weather-main">
        <img
          [src]="getWeatherIconUrl(weather.icon)"
          [alt]="weather.description"
          class="weather-icon"
        />
        <div class="temperature">
          <span class="temp-value">{{ weather.temperature | number:'1.0-0' }}</span>
          <span class="temp-unit">{{ getUnitSymbol() }}</span>
        </div>
      </div>

      <div class="weather-description">
        {{ weather.description | titlecase }}
      </div>

      <div class="weather-details">
        <div class="detail-item">
          <span class="detail-label">Feels Like</span>
          <span class="detail-value">{{ weather.feelsLike | number:'1.0-0' }}{{ getUnitSymbol() }}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Humidity</span>
          <span class="detail-value">{{ weather.humidity }}%</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Wind Speed</span>
          <span class="detail-value">{{ weather.windSpeed | number:'1.1-1' }} {{ getWindSpeedUnit() }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .current-weather {
      background: white;
      border-radius: 10px;
      padding: 2rem;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      margin-bottom: 2rem;
    }

    .location h2 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1.5rem;
      text-align: center;
    }

    .weather-main {
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 1rem 0;
    }

    .weather-icon {
      width: 100px;
      height: 100px;
    }

    .temperature {
      display: flex;
      align-items: flex-start;
    }

    .temp-value {
      font-size: 4rem;
      font-weight: 300;
      color: #333;
    }

    .temp-unit {
      font-size: 2rem;
      color: #666;
      margin-top: 0.5rem;
    }

    .weather-description {
      text-align: center;
      font-size: 1.2rem;
      color: #666;
      margin-bottom: 1.5rem;
    }

    .weather-details {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      padding-top: 1.5rem;
      border-top: 1px solid #eee;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .detail-label {
      font-size: 0.875rem;
      color: #999;
      margin-bottom: 0.25rem;
    }

    .detail-value {
      font-size: 1.125rem;
      color: #333;
      font-weight: 500;
    }

    @media (max-width: 600px) {
      .weather-details {
        grid-template-columns: 1fr;
        gap: 0.75rem;
      }

      .temp-value {
        font-size: 3rem;
      }

      .temp-unit {
        font-size: 1.5rem;
      }
    }
  `]
})
export class CurrentWeatherComponent {
  @Input() weather: CurrentWeather | null = null;
  @Input() temperatureUnit: 'metric' | 'imperial' = 'metric';

  constructor(private weatherService: WeatherService) {}

  getWeatherIconUrl(icon: string): string {
    return this.weatherService.getWeatherIconUrl(icon);
  }

  getUnitSymbol(): string {
    return this.temperatureUnit === 'metric' ? '°C' : '°F';
  }

  getWindSpeedUnit(): string {
    return this.temperatureUnit === 'metric' ? 'm/s' : 'mph';
  }
}
