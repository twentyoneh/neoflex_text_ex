package ru.twentyoneh.calculateservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class BaseResponse {
    BigDecimal total;
    BigDecimal profit;
}
