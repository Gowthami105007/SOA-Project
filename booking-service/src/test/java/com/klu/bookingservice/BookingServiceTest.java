package com.klu.bookingservice;

import com.klu.bookingservice.client.PackageClient;
import com.klu.bookingservice.client.PackageResponse;
import com.klu.bookingservice.client.PaymentClient;
import com.klu.bookingservice.client.PaymentRequest;
import com.klu.bookingservice.client.PaymentResponse;
import com.klu.bookingservice.entity.Booking;
import com.klu.bookingservice.repository.BookingRepository;
import com.klu.bookingservice.service.BookingService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BookingServiceTest {

    @Mock
    private BookingRepository repository;

    @Mock
    private PackageClient packageClient;

    @Mock
    private PaymentClient paymentClient;

    @InjectMocks
    private BookingService bookingService;

    @Test
    void bookingServiceShouldBeCreated() {
        assertNotNull(bookingService);
    }

    @Test
    void createBookingSuccessfully() {

        Booking booking = new Booking();
        booking.setUsername("gowthami");
        booking.setPackageId(1);
        booking.setSeats(2);

        PackageResponse travelPackage = new PackageResponse();
        travelPackage.setId(1);
        travelPackage.setPackageName("Goa Beach Holiday");
        travelPackage.setPrice(15000.0);
        travelPackage.setAvailableSeats(20);

        when(packageClient.getPackageById(1)).thenReturn(travelPackage);

        when(repository.save(any(Booking.class))).thenAnswer(invocation -> {
            Booking saved = invocation.getArgument(0);
            return saved;
        });

        PaymentResponse paymentResponse = new PaymentResponse();
        paymentResponse.setStatus("SUCCESS");

        when(paymentClient.createPayment(any(PaymentRequest.class)))
                .thenReturn(paymentResponse);

        Booking result = bookingService.createBooking(booking);

        assertNotNull(result);
        assertEquals(30000.0, result.getTotalAmount());
        assertEquals("CONFIRMED", result.getStatus());

        verify(packageClient).updatePackage(eq(1), any(PackageResponse.class));
        verify(paymentClient).createPayment(any(PaymentRequest.class));
        verify(repository, times(2)).save(any(Booking.class));
    }

    @Test
    void createBookingFailsWhenSeatsAreInsufficient() {

        Booking booking = new Booking();
        booking.setUsername("gowthami");
        booking.setPackageId(1);
        booking.setSeats(25);

        PackageResponse travelPackage = new PackageResponse();
        travelPackage.setId(1);
        travelPackage.setPackageName("Goa Beach Holiday");
        travelPackage.setPrice(15000.0);
        travelPackage.setAvailableSeats(20);

        when(packageClient.getPackageById(1)).thenReturn(travelPackage);

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> bookingService.createBooking(booking)
        );

        assertEquals("Not enough seats available", exception.getMessage());

        verify(repository, never()).save(any(Booking.class));
        verify(paymentClient, never()).createPayment(any(PaymentRequest.class));
    }

    @Test
    void cancelBookingSuccessfullyAndRefundPayment() {

        Booking booking = mock(Booking.class);

        when(booking.getId()).thenReturn(10);
        when(booking.getStatus()).thenReturn("CONFIRMED");
        when(booking.getPackageId()).thenReturn(1);
        when(booking.getSeats()).thenReturn(2);

        when(repository.findById(10)).thenReturn(Optional.of(booking));

        PaymentResponse refundResponse = new PaymentResponse();
        refundResponse.setStatus("REFUNDED");

        when(paymentClient.refundPayment(10)).thenReturn(refundResponse);

        PackageResponse travelPackage = new PackageResponse();
        travelPackage.setId(1);
        travelPackage.setPackageName("Goa Beach Holiday");
        travelPackage.setPrice(15000.0);
        travelPackage.setAvailableSeats(18);

        when(packageClient.getPackageById(1)).thenReturn(travelPackage);
        when(repository.save(booking)).thenReturn(booking);

        Booking result = bookingService.cancelBooking(10);

        assertNotNull(result);

        verify(paymentClient).refundPayment(10);
        verify(packageClient).getPackageById(1);

        assertEquals(20, travelPackage.getAvailableSeats());

        verify(packageClient).updatePackage(eq(1), any(PackageResponse.class));
        verify(booking).setStatus("CANCELLED");
        verify(repository).save(booking);
    }
}