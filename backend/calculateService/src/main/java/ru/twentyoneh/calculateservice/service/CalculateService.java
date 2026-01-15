package ru.twentyoneh.calculateservice.service;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import ru.twentyoneh.calculateservice.dto.BaseResponse;
import ru.twentyoneh.calculateservice.dto.PaymentRequest;

public interface CalculateService {
    ResponseEntity<BaseResponse> calculate(PaymentRequest paymentRequest);
}
