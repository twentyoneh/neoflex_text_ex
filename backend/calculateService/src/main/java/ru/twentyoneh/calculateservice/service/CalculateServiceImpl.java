package ru.twentyoneh.calculateservice.service;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;
import ru.twentyoneh.calculateservice.dto.BaseResponse;
import ru.twentyoneh.calculateservice.dto.PaymentRequest;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class CalculateServiceImpl implements CalculateService {
    public ResponseEntity<BaseResponse> calculate(PaymentRequest paymentRequest) {
        if (paymentRequest == null) {
            return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
        }
        if(paymentRequest.getMonths() <  1 || paymentRequest.getMonths() > 12 || paymentRequest.getRate() < 1 || paymentRequest.getAmount() < 0) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }

        BigDecimal amount = BigDecimal.valueOf(paymentRequest.getAmount().longValue());

        BigDecimal monthlyRate = BigDecimal.valueOf(paymentRequest.getRate())
                .divide(BigDecimal.valueOf(100), 10, RoundingMode.HALF_UP)
                .divide(BigDecimal.valueOf(12), 10, RoundingMode.HALF_UP);

        BigDecimal factor = BigDecimal.ONE.add(monthlyRate).pow(paymentRequest.getMonths());
        BigDecimal total = amount.multiply(factor);

        BigDecimal profit = total.subtract(amount);

        return ResponseEntity.ok(BaseResponse.builder()
                .total(total)
                .profit(profit)
                .build());
    }
}
