package com.hotelbooking.web.controller;

import com.hotelbooking.web.dto.request.PaymentRequest;
import com.hotelbooking.web.entity.Payment;
import com.hotelbooking.web.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping
    public Payment pay(@Valid @RequestBody PaymentRequest request) {
        return paymentService.processPayment(
                request.getBookingId(),
                request.getAmount()
        );
    }
}