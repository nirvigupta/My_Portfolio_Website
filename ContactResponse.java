package com.portfolio.backend.dto;

import java.time.LocalDateTime;

public class ContactResponse {

    private Long id;
    private String name;
    private String email;
    private String message;
    private LocalDateTime createdAt;

    public ContactResponse(Long id, String name, String email, String message, LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.message = message;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getMessage() {
        return message;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}

