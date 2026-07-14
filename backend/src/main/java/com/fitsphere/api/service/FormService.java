package com.fitsphere.api.service;

import com.fitsphere.api.entity.*;
import com.fitsphere.api.repository.*;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class FormService {

    private final RegistrationRepository registrationRepo;
    private final ContactMessageRepository contactRepo;
    private final NewsletterSubscriptionRepository newsletterRepo;
    private final PaymentRepository paymentRepo;

    public FormService(RegistrationRepository registrationRepo,
                       ContactMessageRepository contactRepo,
                       NewsletterSubscriptionRepository newsletterRepo,
                       PaymentRepository paymentRepo) {
        this.registrationRepo = registrationRepo;
        this.contactRepo = contactRepo;
        this.newsletterRepo = newsletterRepo;
        this.paymentRepo = paymentRepo;
    }

    public Registration submitRegistration(Registration reg) {
        reg.setStatus("pending");
        return registrationRepo.save(reg);
    }

    public ContactMessage submitContact(ContactMessage msg) {
        return contactRepo.save(msg);
    }

    public NewsletterSubscription subscribe(String email) {
        if (newsletterRepo.existsByEmail(email)) {
            throw new IllegalStateException("Already subscribed");
        }
        NewsletterSubscription sub = new NewsletterSubscription();
        sub.setEmail(email);
        return newsletterRepo.save(sub);
    }

    public Payment processPayment(Payment payment) {
        payment.setStatus("completed");
        payment.setTransactionId("FSP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        return paymentRepo.save(payment);
    }
}
