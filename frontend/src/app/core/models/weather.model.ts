export interface CurrentWeather {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  timestamp: number;
}

export interface ForecastDay {
  timestamp: number;
  date: string;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export interface WeatherForecast {
  city: string;
  country: string;
  forecast: ForecastDay[];
}
