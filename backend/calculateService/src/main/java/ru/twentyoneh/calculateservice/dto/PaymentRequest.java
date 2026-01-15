package ru.twentyoneh.calculateservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
public class PaymentRequest {
    Integer amount;
    Integer months;
    Float rate;
}
