package com.crypto_currency_croject.utils;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class DateTimeFormater {

    public static String formateDateTime(){
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("E, MMM HH:mm");
        LocalDateTime dateTime = LocalDateTime.now();
        return dateTime.format(formatter);
    }
}
