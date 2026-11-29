
package com.klu.paymentservice.controller;

import com.klu.paymentservice.entity.Payment;
import com.klu.paymentservice.service.PaymentService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/payments")
public class PaymentController {

    private final PaymentService service;

    @Value("${server.port:8080}")
    private String serverPort;

    public PaymentController(PaymentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Payment> getAllPayments() {
        return service.getAllPayments();
    }

    @GetMapping("/{id}")
    public Payment getPaymentById(@PathVariable Integer id) {
        return service.getPaymentById(id);
    }

    @PostMapping
    public Payment createPayment(@RequestBody Payment payment) {
        return service.createPayment(payment);
    }

    @PutMapping("/refund/{bookingId}")
    public Payment refundPayment(@PathVariable Integer bookingId) {
        return service.refundPaymentByBookingId(bookingId);
    }

    @DeleteMapping("/{id}")
    public String deletePayment(@PathVariable Integer id) {
        service.deletePayment(id);
        return "Payment deleted successfully";
    }

    @GetMapping("/instance")
    public String getInstance() {
        return "Request handled by Payment Service running on port: "
                + serverPort;
    }
}
