package com.kindredgrove.api.controller;

import com.kindredgrove.api.model.Animal;
import com.kindredgrove.api.repository.AnimalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/animals")
public class AnimalController {

    @Autowired
    private AnimalRepository animalRepository;

    @GetMapping
    public List<Animal> getAllAnimals() {
        return animalRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Animal> getAnimalById(@PathVariable Long id) {
        return animalRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Animal createAnimal(@RequestBody Animal animal) {
        return animalRepository.save(animal);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Animal> updateAnimal(@PathVariable Long id, @RequestBody Animal animalDetails) {
        return animalRepository.findById(id)
                .map(animal -> {
                    animal.setName(animalDetails.getName());
                    animal.setStatus(animalDetails.getStatus());
                    animal.setSpecies(animalDetails.getSpecies());
                    animal.setAge(animalDetails.getAge());
                    animal.setGender(animalDetails.getGender());
                    animal.setBio(animalDetails.getBio());
                    animal.setMedicalNotes(animalDetails.getMedicalNotes());
                    animal.setImageUpload(animalDetails.getImageUpload());
                    animal.setHiddenFromGuest(animalDetails.isHiddenFromGuest());
                    return ResponseEntity.ok(animalRepository.save(animal));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAnimal(@PathVariable Long id) {
        return animalRepository.findById(id)
                .map(animal -> {
                    animalRepository.delete(animal);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
