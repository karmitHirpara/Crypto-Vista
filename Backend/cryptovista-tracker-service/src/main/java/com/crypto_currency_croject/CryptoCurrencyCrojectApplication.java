package com.crypto_currency_croject;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class CryptoCurrencyCrojectApplication {
	public static void main(String[] args) {
		SpringApplication.run(CryptoCurrencyCrojectApplication.class, args);
	}
}
