package com.weather.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CurrentWeather {
    private String city;
    private String country;
    private double temperature;
    private double feelsLike;
    private String description;
    private String icon;
    private int humidity;
    private double windSpeed;
    private long timestamp;
}
