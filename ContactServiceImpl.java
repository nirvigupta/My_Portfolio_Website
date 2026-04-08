package com.portfolio.backend.service;

import com.portfolio.backend.dto.ContactRequest;
import com.portfolio.backend.dto.ContactResponse;
import com.portfolio.backend.entity.ContactMessage;
import com.portfolio.backend.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;

@Service
public class ContactServiceImpl implements ContactService {

    private final ContactMessageRepository contactMessageRepository;

    public ContactServiceImpl(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @Override
    public ContactResponse saveMessage(ContactRequest request) {
        ContactMessage contactMessage = new ContactMessage();
        contactMessage.setName(request.getName().trim());
        contactMessage.setEmail(request.getEmail().trim());
        contactMessage.setMessage(request.getMessage().trim());

        ContactMessage savedMessage = contactMessageRepository.save(contactMessage);

        return new ContactResponse(
                savedMessage.getId(),
                savedMessage.getName(),
                savedMessage.getEmail(),
                savedMessage.getMessage(),
                savedMessage.getCreatedAt()
        );
    }
}

