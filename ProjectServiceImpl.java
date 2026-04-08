package com.portfolio.backend.service;

import com.portfolio.backend.dto.ProjectResponse;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ProjectServiceImpl implements ProjectService {

    @Override
    public List<ProjectResponse> getProjects() {
        return List.of(
                new ProjectResponse(
                        "Student Management System",
                        "Full Stack Project",
                        "A full-stack student management system built with Spring Boot and MySQL, including face recognition for student identification and REST API based application flow.",
                        List.of(
                                "Built a full CRUD flow for managing student records.",
                                "Integrated face recognition for student identification.",
                                "Used REST APIs and Thymeleaf to support application flow."
                        ),
                        List.of(
                                "Java",
                                "Spring Boot",
                                "REST APIs",
                                "MySQL",
                                "HTML",
                                "CSS",
                                "Thymeleaf",
                                "Face Recognition"
                        ),
                        "https://github.com/nirvigupta"
                ),
                new ProjectResponse(
                        "Portfolio Website",
                        "Frontend Project",
                        "A responsive personal portfolio website developed using HTML, CSS, and JavaScript to present projects, skills, education, and profile details in a modern layout.",
                        List.of(
                                "Designed a responsive dark-themed UI.",
                                "Added smooth animations, transitions, and typing effect.",
                                "Showcased projects, skills, and professional information clearly."
                        ),
                        List.of(
                                "HTML",
                                "CSS",
                                "JavaScript"
                        ),
                        "https://github.com/nirvigupta"
                )
        );
    }
}

