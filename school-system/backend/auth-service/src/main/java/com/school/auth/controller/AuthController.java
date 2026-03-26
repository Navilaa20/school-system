package com.school.auth.controller;

import com.school.auth.dto.AuthRequest;
import com.school.auth.dto.AuthResponse;
import com.school.auth.model.User;
import com.school.auth.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody AuthRequest request,
                                      @RequestParam(defaultValue = "STUDENT") String role) {
        User user = authService.register(request, User.Role.valueOf(role));
        return ResponseEntity.ok("Usuario registrado: " + user.getUsername());
    }
}
