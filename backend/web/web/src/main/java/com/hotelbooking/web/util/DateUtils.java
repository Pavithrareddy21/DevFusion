package com.hotelbooking.web.util;

import java.time.LocalDate;

public class DateUtils {

    private DateUtils() {
    }

    public static long calculateDays(LocalDate checkIn, LocalDate checkOut) {
        return checkOut.toEpochDay() - checkIn.toEpochDay();
    }

    public static boolean isCheckOutAfterCheckIn(LocalDate checkIn, LocalDate checkOut) {
        return checkOut.isAfter(checkIn);
    }
}