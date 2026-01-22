import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { CurrentWeather, WeatherForecast } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiUrl = '/api/weather';

  constructor(private http: HttpClient) {}

  getCurrentWeather(city: string, unit: string = 'metric'): Observable<CurrentWeather> {
    const params = new HttpParams()
      .set('city', city)
      .set('unit', unit);
    return this.http.get<CurrentWeather>(`${this.apiUrl}/current`, { params })
      .pipe(
        catchError(error => {
          console.error('Error fetching current weather:', error);
          return throwError(() => new Error('Failed to fetch current weather. Please check the city name and try again.'));
        })
      );
  }

  getForecast(city: string, unit: string = 'metric'): Observable<WeatherForecast> {
    const params = new HttpParams()
      .set('city', city)
      .set('unit', unit);
    return this.http.get<WeatherForecast>(`${this.apiUrl}/forecast`, { params })
      .pipe(
        catchError(error => {
          console.error('Error fetching forecast:', error);
          return throwError(() => new Error('Failed to fetch weather forecast. Please check the city name and try again.'));
        })
      );
  }

  getWeatherIconUrl(icon: string): string {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  }
}
