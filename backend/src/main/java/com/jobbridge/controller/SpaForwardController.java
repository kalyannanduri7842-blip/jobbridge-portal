package com.jobbridge.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaForwardController {

    @GetMapping({
        "/jobs",
        "/jobs/{id:\\d+}",
        "/about",
        "/contact",
        "/login",
        "/register",
        "/forgot-password",
        "/admin",
        "/admin/{path:[^\\.]*}",
        "/admin/jobs/new",
        "/admin/jobs/{id:\\d+}/edit",
        "/job-seeker",
        "/job-seeker/{path:[^\\.]*}",
        "/job-seeker/jobs/{id:\\d+}"
    })
    public String forwardSpa() {
        return "forward:/index.html";
    }
}
