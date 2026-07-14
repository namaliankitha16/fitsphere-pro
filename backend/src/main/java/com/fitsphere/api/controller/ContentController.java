package com.fitsphere.api.controller;

import com.fitsphere.api.entity.*;
import com.fitsphere.api.service.ContentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class ContentController {

    private final ContentService contentService;

    public ContentController(ContentService contentService) {
        this.contentService = contentService;
    }

    @GetMapping("/branches")
    public ResponseEntity<List<Branch>> getBranches() {
        return ResponseEntity.ok(contentService.getAllBranches());
    }

    @GetMapping("/branches/{id}")
    public ResponseEntity<Branch> getBranch(@PathVariable String id) {
        Branch b = contentService.getBranchById(id);
        return b != null ? ResponseEntity.ok(b) : ResponseEntity.notFound().build();
    }

    @GetMapping("/plans")
    public ResponseEntity<List<MembershipPlan>> getPlans() {
        return ResponseEntity.ok(contentService.getAllPlans());
    }

    @GetMapping("/facilities")
    public ResponseEntity<List<Facility>> getFacilities() {
        return ResponseEntity.ok(contentService.getAllFacilities());
    }

    @GetMapping("/trainers")
    public ResponseEntity<List<Trainer>> getTrainers() {
        return ResponseEntity.ok(contentService.getAllTrainers());
    }

    @GetMapping("/classes")
    public ResponseEntity<List<FitnessClass>> getClasses() {
        return ResponseEntity.ok(contentService.getAllClasses());
    }

    @GetMapping("/gallery")
    public ResponseEntity<List<GalleryImage>> getGallery() {
        return ResponseEntity.ok(contentService.getAllGalleryImages());
    }

    @GetMapping("/testimonials")
    public ResponseEntity<List<Testimonial>> getTestimonials() {
        return ResponseEntity.ok(contentService.getAllTestimonials());
    }

    @GetMapping("/faqs")
    public ResponseEntity<List<Faq>> getFaqs() {
        return ResponseEntity.ok(contentService.getAllFaqs());
    }

    @GetMapping("/stats")
    public ResponseEntity<List<Stat>> getStats() {
        return ResponseEntity.ok(contentService.getAllStats());
    }
}
