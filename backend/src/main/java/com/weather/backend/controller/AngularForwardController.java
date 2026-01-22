package com.weather.backend.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class AngularForwardController {

    // Forward all non-API requests to Angular's index.html
    // This allows Angular routing to handle the URLs
    @RequestMapping(value = "/**")
    public String forward(HttpServletRequest request) {
        String path = request.getRequestURI();

        // Don't forward API requests
        if (path.startsWith("/api/")) {
            return null;
        }

        // Don't forward requests for static resources
        if (path.matches(".+\\.(js|css|html|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot|json)$")) {
            return null;
        }

        return "forward:/index.html";
    }
}
