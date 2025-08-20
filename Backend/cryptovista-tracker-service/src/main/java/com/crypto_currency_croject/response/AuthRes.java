package com.crypto_currency_croject.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Setter;
import org.springframework.stereotype.Service;

@Data
public class AuthRes {

     private String jwt, message, session;
     private boolean status, isTwoFactorAuthEnabled;

     public AuthRes(){};

     public AuthRes(String session, String message){
          this.session = session;
          this.message = message;
     }
}
