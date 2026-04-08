package com.portfolio.backend.service;

import com.portfolio.backend.dto.ProjectResponse;
import java.util.List;

public interface ProjectService {

    List<ProjectResponse> getProjects();
}

