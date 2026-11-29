package com.klu.packageservice.service;

import com.klu.packageservice.entity.TravelPackage;
import com.klu.packageservice.repository.TravelPackageRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TravelPackageService {

    private final TravelPackageRepository repository;

    public TravelPackageService(TravelPackageRepository repository) {
        this.repository = repository;
    }

    public List<TravelPackage> getAllPackages() {
        return repository.findAll();
    }

    public TravelPackage getPackageById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    public TravelPackage createPackage(TravelPackage travelPackage) {
        return repository.save(travelPackage);
    }

    public TravelPackage updatePackage(Integer id, TravelPackage travelPackage) {
        TravelPackage existing = repository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setPackageName(travelPackage.getPackageName());
        existing.setDestination(travelPackage.getDestination());
        existing.setPrice(travelPackage.getPrice());
        existing.setAvailableSeats(travelPackage.getAvailableSeats());

        return repository.save(existing);
    }

    public void deletePackage(Integer id) {
        repository.deleteById(id);
    }
}
