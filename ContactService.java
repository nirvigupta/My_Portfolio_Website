package com.portfolio.backend.service;

import com.portfolio.backend.dto.ContactRequest;
import com.portfolio.backend.dto.ContactResponse;

public interface ContactService {

    ContactResponse saveMessage(ContactRequest request);
}

