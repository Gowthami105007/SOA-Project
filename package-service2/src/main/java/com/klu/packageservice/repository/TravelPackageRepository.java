package com.klu.packageservice.repository;

import com.klu.packageservice.entity.TravelPackage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TravelPackageRepository extends JpaRepository<TravelPackage, Integer> {
}