package com.weather.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ForecastDay {
    private long timestamp;
    private String date;
    private double tempMin;
    private double tempMax;
    private String description;
    private String icon;
    private int humidity;
    private double windSpeed;
}
