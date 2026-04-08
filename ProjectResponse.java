package com.portfolio.backend.dto;

import java.util.List;

public class ProjectResponse {

    private final String title;
    private final String category;
    private final String summary;
    private final List<String> highlights;
    private final List<String> techStack;
    private final String githubUrl;

    public ProjectResponse(String title,
                           String category,
                           String summary,
                           List<String> highlights,
                           List<String> techStack,
                           String githubUrl) {
        this.title = title;
        this.category = category;
        this.summary = summary;
        this.highlights = highlights;
        this.techStack = techStack;
        this.githubUrl = githubUrl;
    }

    public String getTitle() {
        return title;
    }

    public String getCategory() {
        return category;
    }

    public String getSummary() {
        return summary;
    }

    public List<String> getHighlights() {
        return highlights;
    }

    public List<String> getTechStack() {
        return techStack;
    }

    public String getGithubUrl() {
        return githubUrl;
    }
}
