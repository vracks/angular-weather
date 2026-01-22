import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-weather-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="search-container">
      <h1>Weather Forecast</h1>

      <div class="unit-toggle">
        <button
          (click)="onUnitToggle('metric')"
          [class.active]="temperatureUnit === 'metric'"
          class="unit-button"
        >
          °C
        </button>
        <button
          (click)="onUnitToggle('imperial')"
          [class.active]="temperatureUnit === 'imperial'"
          class="unit-button"
        >
          °F
        </button>
      </div>

      <div class="search-box">
        <input
          type="text"
          [(ngModel)]="city"
          (keyup.enter)="onSearch()"
          placeholder="Enter city name..."
          class="search-input"
        />
        <button
          (click)="onSearch()"
          [disabled]="!city.trim()"
          class="search-button"
        >
          Search
        </button>
      </div>
    </div>
  `,
  styles: [`
    .search-container {
      text-align: center;
      padding: 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 10px;
      margin-bottom: 2rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    h1 {
      margin: 0 0 1.5rem 0;
      font-size: 2rem;
      font-weight: 600;
    }

    .search-box {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      max-width: 500px;
      margin: 0 auto;
    }

    .search-input {
      flex: 1;
      padding: 0.75rem 1rem;
      border: none;
      border-radius: 5px;
      font-size: 1rem;
      outline: none;
    }

    .search-button {
      padding: 0.75rem 2rem;
      background-color: #4CAF50;
      color: white;
      border: none;
      border-radius: 5px;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.3s;
    }

    .search-button:hover:not(:disabled) {
      background-color: #45a049;
    }

    .search-button:disabled {
      background-color: #cccccc;
      cursor: not-allowed;
    }

    .unit-toggle {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .unit-button {
      padding: 0.5rem 1.5rem;
      background-color: rgba(255, 255, 255, 0.2);
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 25px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .unit-button:hover {
      background-color: rgba(255, 255, 255, 0.3);
    }

    .unit-button.active {
      background-color: white;
      color: #667eea;
      border-color: white;
    }

    @media (max-width: 600px) {
      .search-box {
        flex-direction: column;
      }

      .search-button {
        width: 100%;
      }
    }
  `]
})
export class WeatherSearchComponent {
  @Input() temperatureUnit: 'metric' | 'imperial' = 'metric';
  @Output() searchCity = new EventEmitter<string>();
  @Output() unitChange = new EventEmitter<'metric' | 'imperial'>();
  city = '';

  onSearch(): void {
    if (this.city.trim()) {
      this.searchCity.emit(this.city.trim());
    }
  }

  onUnitToggle(unit: 'metric' | 'imperial'): void {
    this.unitChange.emit(unit);
  }
}
