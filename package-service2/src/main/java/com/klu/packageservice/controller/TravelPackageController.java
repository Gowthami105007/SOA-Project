
package com.klu.packageservice.controller;

import com.klu.packageservice.entity.TravelPackage;
import com.klu.packageservice.service.TravelPackageService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/packages")
public class TravelPackageController {

    private final TravelPackageService service;

    @Value("${server.port:8080}")
    private String serverPort;

    public TravelPackageController(TravelPackageService service) {
        this.service = service;
    }

    @GetMapping
    public List<TravelPackage> getAllPackages() {
        return service.getAllPackages();
    }

    @GetMapping("/{id}")
    public TravelPackage getPackageById(@PathVariable Integer id) {
        return service.getPackageById(id);
    }

    @PostMapping
    public TravelPackage createPackage(@RequestBody TravelPackage travelPackage) {
        return service.createPackage(travelPackage);
    }

    @PutMapping("/{id}")
    public TravelPackage updatePackage(
            @PathVariable Integer id,
            @RequestBody TravelPackage travelPackage) {
        return service.updatePackage(id, travelPackage);
    }

    @DeleteMapping("/{id}")
    public String deletePackage(@PathVariable Integer id) {
        service.deletePackage(id);
        return "Package deleted successfully";
    }

    @GetMapping("/instance")
    public String getInstance() {
        return "Request handled by Package Service running on port: "
                + serverPort;
    }
}
