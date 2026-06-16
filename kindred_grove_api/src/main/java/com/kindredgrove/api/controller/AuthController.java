package com.kindredgrove.api.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");
        
        // Mock authentication for MVP based on username equal to role
        if (password != null && password.equals("123") && 
           (username.equals("admin") || username.equals("staff") || username.equals("volunteer") || username.equals("guest"))) {
            Map<String, String> response = new HashMap<>();
            response.put("token", "mock-jwt-token-" + username);
            response.put("role", username);
            response.put("username", username);
            return ResponseEntity.ok(response);
        }
        
        return ResponseEntity.status(401).build();
    }
}
