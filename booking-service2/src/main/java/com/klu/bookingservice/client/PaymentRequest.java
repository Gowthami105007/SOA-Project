package com.klu.bookingservice.client;

public class PaymentRequest {

    private Integer bookingId;
    private String username;
    private Double amount;
    private String status;

    public PaymentRequest() {
    }

    public PaymentRequest(Integer bookingId, String username,
                          Double amount, String status) {
        this.bookingId = bookingId;
        this.username = username;
        this.amount = amount;
        this.status = status;
    }

    public Integer getBookingId() {
        return bookingId;
    }

    public void setBookingId(Integer bookingId) {
        this.bookingId = bookingId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}