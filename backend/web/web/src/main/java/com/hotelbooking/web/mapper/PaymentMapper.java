package com.hotelbooking.web.mapper;

import com.hotelbooking.web.dto.response.PaymentResponse;
import com.hotelbooking.web.entity.Payment;

public class PaymentMapper {

    private PaymentMapper() {
    }

    public static PaymentResponse toResponse(Payment payment) {
        return new PaymentResponse(
                payment.getId(),
                payment.getAmount(),
                payment.getStatus().name(),
                payment.getBooking() != null ? payment.getBooking().getId() : null
        );
    }
}