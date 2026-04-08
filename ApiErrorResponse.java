package com.portfolio.backend.dto;

import java.time.LocalDateTime;
import java.util.Map;

public class ApiErrorResponse {

    private final LocalDateTime timestamp;
    private final String message;
    private final Map<String, String> errors;

    public ApiErrorResponse(LocalDateTime timestamp, String message, Map<String, String> errors) {
        this.timestamp = timestamp;
        this.message = message;
        this.errors = errors;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public String getMessage() {
        return message;
    }

    public Map<String, String> getErrors() {
        return errors;
    }
}

