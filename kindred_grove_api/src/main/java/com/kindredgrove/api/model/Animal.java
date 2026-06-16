package com.kindredgrove.api.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Data
@Entity
public class Animal {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    private String status; // Available, Medical Hold, etc.
    private String species;
    private String age;
    private String gender;
    private String bio;
    private String medicalNotes;
    private String imageUpload;
    private boolean hiddenFromGuest;
}
