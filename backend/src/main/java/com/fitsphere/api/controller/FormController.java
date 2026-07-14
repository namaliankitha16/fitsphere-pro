package com.fitsphere.api.controller;

import com.fitsphere.api.entity.*;
import com.fitsphere.api.service.FormService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class FormController {

    private final FormService formService;

    public FormController(FormService formService) {
        this.formService = formService;
    }

    @PostMapping("/register")
    public ResponseEntity<Registration> register(@Valid @RequestBody Registration registration) {
        return ResponseEntity.ok(formService.submitRegistration(registration));
    }

    @PostMapping("/contact")
    public ResponseEntity<ContactMessage> contact(@Valid @RequestBody ContactMessage message) {
        return ResponseEntity.ok(formService.submitContact(message));
    }

    @PostMapping("/newsletter")
    public ResponseEntity<?> newsletter(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email is required"));
        }
        try {
            return ResponseEntity.ok(formService.subscribe(email));
        } catch (IllegalStateException e) {
            return ResponseEntity.ok(Map.of("message", "Already subscribed"));
        }
    }

    @PostMapping("/payment")
    public ResponseEntity<Payment> payment(@RequestBody Payment payment) {
        return ResponseEntity.ok(formService.processPayment(payment));
    }
}
