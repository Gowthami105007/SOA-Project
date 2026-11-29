package com.klu.bookingservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "PAYMENT-SERVICE")
public interface PaymentClient {

    @PostMapping("/payments")
    PaymentResponse createPayment(@RequestBody PaymentRequest paymentRequest);

    @PutMapping("/payments/refund/{bookingId}")
    PaymentResponse refundPayment(@PathVariable("bookingId") Integer bookingId);
}