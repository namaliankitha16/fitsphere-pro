package com.fitsphere.api.service;

import com.fitsphere.api.entity.*;
import com.fitsphere.api.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContentService {

    private final BranchRepository branchRepo;
    private final MembershipPlanRepository planRepo;
    private final FacilityRepository facilityRepo;
    private final TrainerRepository trainerRepo;
    private final FitnessClassRepository classRepo;
    private final GalleryImageRepository galleryRepo;
    private final TestimonialRepository testimonialRepo;
    private final FaqRepository faqRepo;
    private final StatRepository statRepo;

    public ContentService(BranchRepository branchRepo, MembershipPlanRepository planRepo,
                          FacilityRepository facilityRepo, TrainerRepository trainerRepo,
                          FitnessClassRepository classRepo, GalleryImageRepository galleryRepo,
                          TestimonialRepository testimonialRepo, FaqRepository faqRepo,
                          StatRepository statRepo) {
        this.branchRepo = branchRepo;
        this.planRepo = planRepo;
        this.facilityRepo = facilityRepo;
        this.trainerRepo = trainerRepo;
        this.classRepo = classRepo;
        this.galleryRepo = galleryRepo;
        this.testimonialRepo = testimonialRepo;
        this.faqRepo = faqRepo;
        this.statRepo = statRepo;
    }

    public List<Branch> getAllBranches() { return branchRepo.findAll(); }
    public Branch getBranchById(String id) { return branchRepo.findById(id).orElse(null); }

    public List<MembershipPlan> getAllPlans() { return planRepo.findAll(); }

    public List<Facility> getAllFacilities() { return facilityRepo.findAll(); }

    public List<Trainer> getAllTrainers() { return trainerRepo.findAll(); }

    public List<FitnessClass> getAllClasses() { return classRepo.findAll(); }

    public List<GalleryImage> getAllGalleryImages() { return galleryRepo.findAll(); }

    public List<Testimonial> getAllTestimonials() { return testimonialRepo.findAll(); }

    public List<Faq> getAllFaqs() { return faqRepo.findAll(); }

    public List<Stat> getAllStats() { return statRepo.findAll(); }
}
