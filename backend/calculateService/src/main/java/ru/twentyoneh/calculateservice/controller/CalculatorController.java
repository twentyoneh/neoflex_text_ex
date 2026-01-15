package ru.twentyoneh.calculateservice.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import ru.twentyoneh.calculateservice.dto.BaseResponse;
import ru.twentyoneh.calculateservice.dto.PaymentRequest;

public interface CalculatorController {
    ResponseEntity<BaseResponse> calculate(@RequestBody PaymentRequest paymentRequest);
}
