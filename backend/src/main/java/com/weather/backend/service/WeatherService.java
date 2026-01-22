package com.weather.backend.service;

import com.weather.backend.dto.OpenWeatherCurrentResponse;
import com.weather.backend.dto.OpenWeatherForecastResponse;
import com.weather.backend.model.CurrentWeather;
import com.weather.backend.model.ForecastDay;
import com.weather.backend.model.WeatherForecast;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class WeatherService {

    @Value("${openweathermap.api.key}")
    private String apiKey;

    @Value("${openweathermap.api.url:https://api.openweathermap.org/data/2.5}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public CurrentWeather getCurrentWeather(String city, String unit) {
        String url = String.format("%s/weather?q=%s&appid=%s&units=%s",
                                    apiUrl, city, apiKey, unit);

        OpenWeatherCurrentResponse response = restTemplate.getForObject(url, OpenWeatherCurrentResponse.class);

        if (response == null) {
            throw new RuntimeException("Failed to fetch weather data");
        }

        CurrentWeather weather = new CurrentWeather();
        weather.setCity(response.getName());
        weather.setCountry(response.getSys().getCountry());
        weather.setTemperature(response.getMain().getTemp());
        weather.setFeelsLike(response.getMain().getFeels_like());
        weather.setDescription(response.getWeather().get(0).getDescription());
        weather.setIcon(response.getWeather().get(0).getIcon());
        weather.setHumidity(response.getMain().getHumidity());
        weather.setWindSpeed(response.getWind().getSpeed());
        weather.setTimestamp(response.getDt());

        return weather;
    }

    public WeatherForecast getForecast(String city, String unit) {
        String url = String.format("%s/forecast?q=%s&appid=%s&units=%s",
                                    apiUrl, city, apiKey, unit);

        OpenWeatherForecastResponse response = restTemplate.getForObject(url, OpenWeatherForecastResponse.class);

        if (response == null) {
            throw new RuntimeException("Failed to fetch forecast data");
        }

        // Group forecast items by date and get one forecast per day (using noon forecast)
        Map<LocalDate, OpenWeatherForecastResponse.ForecastItem> dailyForecasts = response.getList().stream()
                .collect(Collectors.groupingBy(
                        item -> Instant.ofEpochSecond(item.getDt())
                                      .atZone(ZoneId.systemDefault())
                                      .toLocalDate(),
                        TreeMap::new,
                        Collectors.collectingAndThen(
                                Collectors.toList(),
                                list -> list.stream()
                                           .min(Comparator.comparingInt(item ->
                                                   Math.abs(Instant.ofEpochSecond(item.getDt())
                                                          .atZone(ZoneId.systemDefault())
                                                          .getHour() - 12)))
                                           .orElse(list.get(0))
                        )
                ));

        List<ForecastDay> forecastDays = dailyForecasts.entrySet().stream()
                .limit(5)
                .map(entry -> {
                    LocalDate date = entry.getKey();
                    OpenWeatherForecastResponse.ForecastItem item = entry.getValue();

                    // Get min/max temps for the day
                    List<OpenWeatherForecastResponse.ForecastItem> dayItems = response.getList().stream()
                            .filter(i -> Instant.ofEpochSecond(i.getDt())
                                               .atZone(ZoneId.systemDefault())
                                               .toLocalDate()
                                               .equals(date))
                            .toList();

                    double tempMin = dayItems.stream()
                            .mapToDouble(i -> i.getMain().getTemp_min())
                            .min()
                            .orElse(item.getMain().getTemp_min());

                    double tempMax = dayItems.stream()
                            .mapToDouble(i -> i.getMain().getTemp_max())
                            .max()
                            .orElse(item.getMain().getTemp_max());

                    ForecastDay forecastDay = new ForecastDay();
                    forecastDay.setTimestamp(item.getDt());
                    forecastDay.setDate(date.format(DateTimeFormatter.ISO_LOCAL_DATE));
                    forecastDay.setTempMin(tempMin);
                    forecastDay.setTempMax(tempMax);
                    forecastDay.setDescription(item.getWeather().get(0).getDescription());
                    forecastDay.setIcon(item.getWeather().get(0).getIcon());
                    forecastDay.setHumidity(item.getMain().getHumidity());
                    forecastDay.setWindSpeed(item.getWind().getSpeed());

                    return forecastDay;
                })
                .collect(Collectors.toList());

        WeatherForecast forecast = new WeatherForecast();
        forecast.setCity(response.getCity().getName());
        forecast.setCountry(response.getCity().getCountry());
        forecast.setForecast(forecastDays);

        return forecast;
    }
}
