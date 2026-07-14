package com.fitsphere.api.seeder;

import com.fitsphere.api.entity.*;
import com.fitsphere.api.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final BranchRepository branchRepo;
    private final MembershipPlanRepository planRepo;
    private final FacilityRepository facilityRepo;
    private final TrainerRepository trainerRepo;
    private final FitnessClassRepository classRepo;
    private final GalleryImageRepository galleryRepo;
    private final TestimonialRepository testimonialRepo;
    private final FaqRepository faqRepo;
    private final StatRepository statRepo;

    public DataSeeder(BranchRepository branchRepo, MembershipPlanRepository planRepo,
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

    @Override
    public void run(String... args) {
        seedBranches();
        seedPlans();
        seedFacilities();
        seedTrainers();
        seedClasses();
        seedGallery();
        seedTestimonials();
        seedFaqs();
        seedStats();
    }

    private void seedBranches() {
        if (branchRepo.count() > 0) return;
        branchRepo.save(new BranchData("jubilee-hills", "Jubilee Hills", "Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033", "+91 98765 43210", "5:00 AM - 11:00 PM", "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1600", 17.4326, 78.4071).toEntity());
        branchRepo.save(new BranchData("banjara-hills", "Banjara Hills", "Road No. 12, Banjara Hills, Hyderabad, Telangana 500034", "+91 98765 43211", "5:00 AM - 11:00 PM", "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1600", 17.4156, 78.4347).toEntity());
        branchRepo.save(new BranchData("gachibowli", "Gachibowli", "DLF Cyber City, Gachibowli, Hyderabad, Telangana 500032", "+91 98765 43212", "5:00 AM - 11:00 PM", "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=1600", 17.4401, 78.3489).toEntity());
        branchRepo.save(new BranchData("madhapur", "Madhapur", "HITEC City, Madhapur, Hyderabad, Telangana 500081", "+91 98765 43213", "5:00 AM - 11:00 PM", "https://images.pexels.com/photos/28080/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1600", 17.4483, 78.3915).toEntity());
    }

    private void seedPlans() {
        if (planRepo.count() > 0) return;
        planRepo.save(createPlan("Starter", 1999, "month", false, List.of("Full gym access", "2 group classes / week", "Locker access", "Fitness assessment", "Mobile app access")));
        planRepo.save(createPlan("Pro", 3499, "month", true, List.of("Everything in Starter", "Unlimited group classes", "1 PT session / week", "Nutrition plan", "Steam & sauna access", "Guest passes (2/month)")));
        planRepo.save(createPlan("Elite", 5999, "month", false, List.of("Everything in Pro", "Unlimited PT sessions", "Custom diet plan", "Spa & massage access", "Priority booking", "Unlimited guest passes", "Free supplements")));
    }

    private MembershipPlan createPlan(String name, int price, String period, boolean popular, List<String> features) {
        MembershipPlan p = new MembershipPlan();
        p.setName(name); p.setPrice(price); p.setPeriod(period); p.setPopular(popular); p.setFeatures(features);
        return p;
    }

    private void seedFacilities() {
        if (facilityRepo.count() > 0) return;
        String[][] data = {
            {"Cardio Area", "HeartPulse", "Premium treadmills, ellipticals, and rowing machines with personal screens.", "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Strength Zone", "Dumbbell", "Olympic-grade free weights and plate-loaded machines for serious gains.", "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"CrossFit Box", "Flame", "Battle ropes, boxes, and rigs for high-intensity functional training.", "https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Yoga Studio", "Flower2", "Serene space for yoga, meditation, and mindfulness practice.", "https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Zumba Studio", "Music", "Dance your way to fitness with energetic Zumba sessions.", "https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Steam Room", "Waves", "Relax and recover in our luxurious steam rooms.", "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Sauna", "Thermometer", "Traditional Finnish sauna for muscle recovery and detox.", "https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Lockers", "Lock", "Secure, spacious lockers with biometric access.", "https://images.pexels.com/photos/3807329/pexels-photo-3807329.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Showers", "ShowerHead", "Premium shower facilities with complimentary toiletries.", "https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Parking", "Car", "Ample secure parking for all members and guests.", "https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Wi-Fi", "Wifi", "High-speed fiber internet throughout the facility.", "https://images.pexels.com/photos/4219659/pexels-photo-4219659.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Healthy Cafe", "Coffee", "Fresh smoothies, salads, and protein-packed meals.", "https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=800"},
            {"Supplement Store", "Package", "Premium supplements and fitness gear at member prices.", "https://images.pexels.com/photos/3761262/pexels-photo-3761262.jpeg?auto=compress&cs=tinysrgb&w=800"}
        };
        for (String[] d : data) {
            Facility f = new Facility();
            f.setName(d[0]); f.setIcon(d[1]); f.setDescription(d[2]); f.setImage(d[3]);
            facilityRepo.save(f);
        }
    }

    private void seedTrainers() {
        if (trainerRepo.count() > 0) return;
        trainerRepo.save(createTrainer("Arjun Reddy", "Head Strength Coach", "12 years", List.of("NASM-CPT", "ACE Strength Specialist", "Kettlebell Level 3"), "Strength & Hypertrophy", 4.9, 284, "https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=600"));
        trainerRepo.save(createTrainer("Sneha Patel", "Yoga & Pilates Master", "10 years", List.of("RYT-500", "Pilates Certification", "Meditation Coach"), "Flexibility & Mindfulness", 5.0, 312, "https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=600"));
        trainerRepo.save(createTrainer("Vikram Singh", "CrossFit Level 3 Trainer", "8 years", List.of("CF-L3", "Olympic Lifting Certified", "Mobility Specialist"), "CrossFit & Functional", 4.8, 198, "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=600"));
        trainerRepo.save(createTrainer("Priya Sharma", "Zumba & Dance Fitness", "7 years", List.of("ZIN Licensed", "Bokwa Certified", "Dance Fitness Pro"), "Cardio Dance", 4.9, 256, "https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=600"));
        trainerRepo.save(createTrainer("Rajesh Kumar", "HIIT & Boxing Coach", "9 years", List.of("ACE Personal Trainer", "Boxing Coach Level 2", "HIIT Specialist"), "HIIT & Combat", 4.7, 167, "https://images.pexels.com/photos/703012/pexels-photo-703012.jpeg?auto=compress&cs=tinysrgb&w=600"));
        trainerRepo.save(createTrainer("Ananya Iyer", "Nutrition & Wellness Coach", "6 years", List.of("Precision Nutrition L1", "Sports Nutrition", "Wellness Coach"), "Nutrition & Weight Loss", 5.0, 143, "https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=600"));
    }

    private Trainer createTrainer(String name, String role, String exp, List<String> certs, String spec, double rating, int reviews, String image) {
        Trainer t = new Trainer();
        t.setName(name); t.setRole(role); t.setExperience(exp); t.setCertifications(certs);
        t.setSpecialization(spec); t.setRating(rating); t.setReviews(reviews); t.setImage(image);
        return t;
    }

    private void seedClasses() {
        if (classRepo.count() > 0) return;
        String[][] data = {
            {"Yoga", "Monday", "7:00 AM", "60 min", "Beginner", "Sneha Patel", "https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=600", "Start your week with mindful movement and breathwork."},
            {"HIIT", "Monday", "6:00 PM", "45 min", "Advanced", "Rajesh Kumar", "https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=600", "High-intensity intervals to torch calories fast."},
            {"CrossFit", "Tuesday", "7:00 AM", "60 min", "Advanced", "Vikram Singh", "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=600", "Functional movements at high intensity."},
            {"Boxing", "Tuesday", "6:30 PM", "50 min", "Intermediate", "Rajesh Kumar", "https://images.pexels.com/photos/703012/pexels-photo-703012.jpeg?auto=compress&cs=tinysrgb&w=600", "Learn technique while building power and cardio."},
            {"Strength Training", "Wednesday", "7:00 AM", "75 min", "Intermediate", "Arjun Reddy", "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600", "Build muscle with progressive overload programming."},
            {"Zumba", "Wednesday", "6:00 PM", "45 min", "Beginner", "Priya Sharma", "https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=600", "Dance fitness that feels like a party."},
            {"Pilates", "Thursday", "8:00 AM", "55 min", "Intermediate", "Sneha Patel", "https://images.pexels.com/photos/3822902/pexels-photo-3822902.jpeg?auto=compress&cs=tinysrgb&w=600", "Core strength, posture, and controlled movement."},
            {"HIIT", "Thursday", "7:00 PM", "45 min", "Advanced", "Rajesh Kumar", "https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=600", "Push your limits with metabolic conditioning."},
            {"Yoga", "Friday", "7:00 AM", "60 min", "Beginner", "Sneha Patel", "https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=600", "Wind down the week with restorative flows."},
            {"CrossFit", "Friday", "6:30 PM", "60 min", "Advanced", "Vikram Singh", "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=600", "Friday WOD — test your fitness gains."},
            {"Boxing", "Saturday", "9:00 AM", "50 min", "Intermediate", "Rajesh Kumar", "https://images.pexels.com/photos/703012/pexels-photo-703012.jpeg?auto=compress&cs=tinysrgb&w=600", "Weekend warrior boxing circuit."},
            {"Zumba", "Saturday", "11:00 AM", "45 min", "Beginner", "Priya Sharma", "https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=600", "Weekend dance party to burn calories."}
        };
        for (String[] d : data) {
            FitnessClass c = new FitnessClass();
            c.setName(d[0]); c.setDay(d[1]); c.setTime(d[2]); c.setDuration(d[3]);
            c.setDifficulty(d[4]); c.setTrainer(d[5]); c.setImage(d[6]); c.setDescription(d[7]);
            classRepo.save(c);
        }
    }

    private void seedGallery() {
        if (galleryRepo.count() > 0) return;
        String[][] data = {
            {"https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1200", "Main Gym Floor", "Facility"},
            {"https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1200", "Strength Zone", "Equipment"},
            {"https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=1200", "CrossFit Training", "Workout"},
            {"https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=1200", "Yoga Studio", "Facility"},
            {"https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=1200", "Zumba Class", "Workout"},
            {"https://images.pexels.com/photos/703012/pexels-photo-703012.jpeg?auto=compress&cs=tinysrgb&w=1200", "Boxing Ring", "Equipment"},
            {"https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=1200", "Functional Training", "Workout"},
            {"https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1200", "Healthy Cafe", "Facility"},
            {"https://images.pexels.com/photos/3761262/pexels-photo-3761262.jpeg?auto=compress&cs=tinysrgb&w=1200", "Supplement Store", "Facility"},
            {"https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=1200", "Cardio Section", "Equipment"},
            {"https://images.pexels.com/photos/28080/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200", "Free Weights", "Equipment"},
            {"https://images.pexels.com/photos/3822902/pexels-photo-3822902.jpeg?auto=compress&cs=tinysrgb&w=1200", "Pilates Session", "Workout"}
        };
        for (String[] d : data) {
            GalleryImage g = new GalleryImage();
            g.setSrc(d[0]); g.setTitle(d[1]); g.setCategory(d[2]);
            galleryRepo.save(g);
        }
    }

    private void seedTestimonials() {
        if (testimonialRepo.count() > 0) return;
        String[][] data = {
            {"Karthik Reddy", "Lost 18 kg in 6 months", "5", "https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=400", "FitSphere Pro completely transformed my life. The trainers are world-class and the facilities are unmatched in Hyderabad. I never thought I could achieve this level of fitness."},
            {"Lakshmi Rao", "Marathon Finisher", "5", "https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=400", "From couch to marathon runner! The HIIT classes and personal training sessions built my endurance. The community here keeps you motivated every single day."},
            {"Sai Teja", "Gained 10 kg muscle", "5", "https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=400", "The strength zone is incredible. Olympic-grade equipment and Arjun sir's coaching helped me pack on serious muscle. Best gym investment I've ever made."},
            {"Divya Krishnan", "Yoga Enthusiast", "5", "https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=400", "The yoga studio is a peaceful sanctuary. Sneha's classes improved my flexibility and mental clarity. The steam room after yoga is pure bliss!"},
            {"Harish Gupta", "CrossFit Convert", "5", "https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=400", "I tried CrossFit for the first time here and got hooked. Vikram pushes you to your limits safely. The community WODs are the highlight of my week."},
            {"Sindhu Menon", "Post-Pregnancy Transformation", "5", "https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=400", "After my pregnancy, I thought getting back in shape was impossible. The nutrition coaching and Pilates classes helped me regain my confidence and strength."}
        };
        for (String[] d : data) {
            Testimonial t = new Testimonial();
            t.setName(d[0]); t.setRole(d[1]); t.setRating(Integer.parseInt(d[2])); t.setImage(d[3]); t.setText(d[4]);
            testimonialRepo.save(t);
        }
    }

    private void seedFaqs() {
        if (faqRepo.count() > 0) return;
        String[][] data = {
            {"What are the FitSphere Pro operating hours?", "All our branches are open from 5:00 AM to 11:00 PM, 365 days a year including holidays."},
            {"Can I freeze my membership?", "Yes! Pro and Elite members can freeze their membership for up to 30 days per year at no extra cost. Starter members can freeze for 15 days."},
            {"Do you offer a free trial?", "Absolutely. We offer a complimentary 1-day guest pass. You can book it through our website or by visiting any branch."},
            {"Is there a joining fee?", "There is a one-time registration fee of Rs. 999 which includes your fitness assessment and access card. This is waived during promotional periods."},
            {"Can I use all branches with one membership?", "Pro and Elite members have access to all four Hyderabad branches. Starter members have access to their home branch with optional cross-branch day passes."},
            {"What should I bring for my first visit?", "Just bring a valid ID, comfortable workout clothes, and a water bottle. We provide towels, and lockers are available for your belongings."},
            {"Do you provide personal training?", "Yes, we have certified personal trainers available. Pro members get 1 PT session per week included, while Elite members enjoy unlimited PT sessions."},
            {"Is there parking available?", "Yes, all our branches have ample secure parking for members and guests at no additional cost."},
            {"What is your cancellation policy?", "Memberships are month-to-month with no long-term lock-in. You can cancel with 30 days notice. Annual plans have a pro-rated refund policy."},
            {"Do you have female trainers?", "Yes, we have certified female trainers across all branches. We also offer ladies-only hours in the yoga and Zumba studios."}
        };
        for (String[] d : data) {
            Faq f = new Faq();
            f.setQuestion(d[0]); f.setAnswer(d[1]);
            faqRepo.save(f);
        }
    }

    private void seedStats() {
        if (statRepo.count() > 0) return;
        statRepo.save(createStat("Active Members", 5200, "+"));
        statRepo.save(createStat("Certified Trainers", 25, "+"));
        statRepo.save(createStat("Weekly Classes", 80, "+"));
        statRepo.save(createStat("Branches in Hyderabad", 4, ""));
    }

    private Stat createStat(String label, int value, String suffix) {
        Stat s = new Stat();
        s.setLabel(label); s.setValue(value); s.setSuffix(suffix);
        return s;
    }

    private record BranchData(String id, String name, String address, String phone, String hours, String image, double lat, double lng) {
        Branch toEntity() {
            Branch b = new Branch();
            b.setId(id); b.setName(name); b.setAddress(address); b.setPhone(phone);
            b.setHours(hours); b.setImage(image); b.setLat(lat); b.setLng(lng);
            return b;
        }
    }
}
