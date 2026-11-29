package com.klu.paymentservice.service;

import com.klu.paymentservice.entity.Payment;
import com.klu.paymentservice.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {

    private final PaymentRepository repository;

    public PaymentService(PaymentRepository repository) {
        this.repository = repository;
    }

    public List<Payment> getAllPayments() {
        return repository.findAll();
    }

    public Payment getPaymentById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    public Payment createPayment(Payment payment) {
        payment.setStatus("SUCCESS");
        return repository.save(payment);
    }

    public Payment refundPaymentByBookingId(Integer bookingId) {
        Payment payment = repository.findByBookingId(bookingId)
                .orElseThrow(() ->
                        new RuntimeException("Payment not found for booking ID: " + bookingId));

        if ("REFUNDED".equalsIgnoreCase(payment.getStatus())) {
            return payment;
        }

        if (!"SUCCESS".equalsIgnoreCase(payment.getStatus())) {
            throw new RuntimeException("Only successful payments can be refunded");
        }

        payment.setStatus("REFUNDED");
        return repository.save(payment);
    }

    public void deletePayment(Integer id) {
        repository.deleteById(id);
    }
}