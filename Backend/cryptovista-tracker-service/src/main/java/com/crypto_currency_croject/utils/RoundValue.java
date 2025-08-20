package com.crypto_currency_croject.utils;

import lombok.Getter;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Getter
public class RoundValue {

    public static Double Round(double value, int decimalNo){
        BigDecimal bigDecimal = BigDecimal.valueOf(value).setScale(decimalNo, RoundingMode.FLOOR);
        return bigDecimal.doubleValue();
    }
}
