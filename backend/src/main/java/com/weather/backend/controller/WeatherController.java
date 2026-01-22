package com.weather.backend.controller;

import com.weather.backend.model.CurrentWeather;
import com.weather.backend.model.WeatherForecast;
import com.weather.backend.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    @Autowired
    private WeatherService weatherService;

    @GetMapping("/current")
    public ResponseEntity<CurrentWeather> getCurrentWeather(
            @RequestParam String city,
            @RequestParam(defaultValue = "metric") String unit) {
        try {
            CurrentWeather weather = weatherService.getCurrentWeather(city, unit);
            return ResponseEntity.ok(weather);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/forecast")
    public ResponseEntity<WeatherForecast> getForecast(
            @RequestParam String city,
            @RequestParam(defaultValue = "metric") String unit) {
        try {
            WeatherForecast forecast = weatherService.getForecast(city, unit);
            return ResponseEntity.ok(forecast);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
