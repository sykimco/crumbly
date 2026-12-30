package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.dto.BakeryDetailResponse;
import com.crumbly.backend.bakery.dto.BakeryListResponse;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class BakeryService {

    private final BakeryRepository bakeryRepository;

    public BakeryService(BakeryRepository bakeryRepository) {
        this.bakeryRepository = bakeryRepository;
    }

    public List<BakeryListResponse> getBakeries() {

        List<Bakery> bakeries = bakeryRepository.findAll();

        return bakeries.stream()
                .map(BakeryListResponse::new)
                .toList();
    }

    public BakeryDetailResponse getBakeryDetail(Long bakeryId) {

        Bakery bakery = bakeryRepository.findById(bakeryId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "빵집을 찾을 수 없습니다."));

        return new BakeryDetailResponse(bakery);
    }
}