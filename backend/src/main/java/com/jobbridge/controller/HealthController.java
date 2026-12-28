package com.jobbridge.controller;

import com.jobbridge.dto.ApiResponse;
import java.util.Map;
import javax.sql.DataSource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    private final DataSource dataSource;

    public HealthController(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @GetMapping("/api/health")
    public ApiResponse<Map<String, String>> health() {
        String db = "UP";
        try (var conn = dataSource.getConnection()) {
            if (!conn.isValid(2)) db = "DEGRADED";
        } catch (Exception ex) {
            db = "DOWN";
        }
        return ApiResponse.ok("JobBridge API operational", Map.of("status", "UP", "database", db));
    }
}
