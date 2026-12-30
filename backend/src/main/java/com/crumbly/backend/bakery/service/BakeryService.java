package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.dto.BakeryDetailResponse;
import com.crumbly.backend.bakery.dto.BakeryListResponse;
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

    public List<BakeryListResponse> getOpenBakeries(String keyword, String district) {
        return bakeryRepository.findOpen(blankToNull(keyword), blankToNull(district)).stream()
                .map(BakeryListResponse::new)
                .toList();
    }

    /** 이미 만든 코스에서 열 수 있도록 폐업한 빵집도 돌려준다. */
    public BakeryDetailResponse getBakeryDetail(Long bakeryId) {
        return bakeryRepository.findById(bakeryId)
                .map(BakeryDetailResponse::new)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "빵집을 찾을 수 없습니다."));
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.strip();
    }
}
