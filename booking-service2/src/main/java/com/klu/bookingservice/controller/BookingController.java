
package com.klu.bookingservice.controller;

import com.klu.bookingservice.entity.Booking;
import com.klu.bookingservice.service.BookingService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings")
public class BookingController {

    private final BookingService service;

    @Value("${server.port:8080}")
    private String serverPort;

    public BookingController(BookingService service) {
        this.service = service;
    }

    @GetMapping
    public List<Booking> getAllBookings() {
        return service.getAllBookings();
    }

    @GetMapping("/{id}")
    public Booking getBookingById(@PathVariable Integer id) {
        return service.getBookingById(id);
    }

    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        return service.createBooking(booking);
    }

    @PutMapping("/{id}/cancel")
    public Booking cancelBooking(@PathVariable Integer id) {
        return service.cancelBooking(id);
    }

    @DeleteMapping("/{id}")
    public String deleteBooking(@PathVariable Integer id) {
        service.deleteBooking(id);
        return "Booking deleted successfully";
    }

    @GetMapping("/instance")
    public String getInstance() {
        return "Request handled by Booking Service running on port: "
                + serverPort;
    }
}
