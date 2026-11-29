package com.klu.bookingservice.service;

import com.klu.bookingservice.client.PackageClient;
import com.klu.bookingservice.client.PackageResponse;
import com.klu.bookingservice.client.PaymentClient;
import com.klu.bookingservice.client.PaymentRequest;
import com.klu.bookingservice.client.PaymentResponse;
import com.klu.bookingservice.entity.Booking;
import com.klu.bookingservice.repository.BookingRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    private final BookingRepository repository;
    private final PackageClient packageClient;
    private final PaymentClient paymentClient;

    public BookingService(BookingRepository repository,
                          PackageClient packageClient,
                          PaymentClient paymentClient) {
        this.repository = repository;
        this.packageClient = packageClient;
        this.paymentClient = paymentClient;
    }

    public List<Booking> getAllBookings() {
        return repository.findAll();
    }

    public Booking getBookingById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    public Booking createBooking(Booking booking) {

        PackageResponse travelPackage =
                packageClient.getPackageById(booking.getPackageId());

        if (travelPackage == null) {
            throw new RuntimeException("Package not found");
        }

        if (travelPackage.getAvailableSeats() < booking.getSeats()) {
            throw new RuntimeException("Not enough seats available");
        }

        double totalAmount =
                travelPackage.getPrice() * booking.getSeats();

        booking.setTotalAmount(totalAmount);
        booking.setStatus("PENDING");

        Booking savedBooking = repository.save(booking);

        travelPackage.setAvailableSeats(
                travelPackage.getAvailableSeats() - booking.getSeats()
        );

        packageClient.updatePackage(
                booking.getPackageId(),
                travelPackage
        );

        PaymentRequest paymentRequest = new PaymentRequest(
                savedBooking.getId(),
                savedBooking.getUsername(),
                savedBooking.getTotalAmount(),
                "PENDING"
        );

        PaymentResponse paymentResponse =
                paymentClient.createPayment(paymentRequest);

        if (paymentResponse != null) {
            savedBooking.setStatus("CONFIRMED");
            savedBooking = repository.save(savedBooking);
        }

        return savedBooking;
    }

    public Booking cancelBooking(Integer id) {

        Booking booking = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        if ("CANCELLED".equalsIgnoreCase(booking.getStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }

        if (!"CONFIRMED".equalsIgnoreCase(booking.getStatus())) {
            throw new RuntimeException(
                    "Only confirmed bookings can be cancelled");
        }

        PaymentResponse refundResponse =
                paymentClient.refundPayment(booking.getId());

        if (refundResponse == null ||
                !"REFUNDED".equalsIgnoreCase(refundResponse.getStatus())) {
            throw new RuntimeException("Payment refund failed");
        }

        PackageResponse travelPackage =
                packageClient.getPackageById(booking.getPackageId());

        if (travelPackage == null) {
            throw new RuntimeException("Package not found");
        }

        travelPackage.setAvailableSeats(
                travelPackage.getAvailableSeats() + booking.getSeats()
        );

        packageClient.updatePackage(
                booking.getPackageId(),
                travelPackage
        );

        booking.setStatus("CANCELLED");

        return repository.save(booking);
    }

    public void deleteBooking(Integer id) {
        repository.deleteById(id);
    }
}