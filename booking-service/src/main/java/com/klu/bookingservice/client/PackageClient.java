package com.klu.bookingservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "PACKAGE-SERVICE")
public interface PackageClient {

    @GetMapping("/packages/{id}")
    PackageResponse getPackageById(@PathVariable Integer id);

    @PutMapping("/packages/{id}")
    PackageResponse updatePackage(
            @PathVariable Integer id,
            @RequestBody PackageResponse packageData);
}
