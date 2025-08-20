package io.reflectoring.demo.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class Employee {

    @Id
    private Integer id;

    private String name;

    private int age;

    private double sallary;


}
