package ru.twentyoneh.calculateservice.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ru.twentyoneh.calculateservice.dto.BaseResponse;
import ru.twentyoneh.calculateservice.dto.PaymentRequest;
import ru.twentyoneh.calculateservice.service.CalculateService;
import ru.twentyoneh.calculateservice.service.CalculateServiceImpl;

@RestController
@RequestMapping("/api")
public class CalculatorControllerImpl implements CalculatorController {
    private final CalculateService calculateService;

    public CalculatorControllerImpl(CalculateServiceImpl calculateService) {
        this.calculateService = calculateService;
    }


    @PostMapping("/calculate")
    public ResponseEntity<BaseResponse> calculate(@RequestBody PaymentRequest paymentRequest) {
        return calculateService.calculate(paymentRequest);
    }
}
