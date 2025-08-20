package com.crypto_currency_croject.request;


import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class UserReq {

    @JsonProperty("fname")
    private String fName;

    @JsonProperty("lname")
    private String lName;

    @JsonProperty("email")
    private String email;

    @JsonProperty("password")
    private String password;

}