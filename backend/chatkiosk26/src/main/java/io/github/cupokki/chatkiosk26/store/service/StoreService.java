package io.github.cupokki.chatkiosk26.store.service;

import io.github.cupokki.chatkiosk26.category.dto.CategoryDto;
import io.github.cupokki.chatkiosk26.menu.repository.MenuRepository;
import io.github.cupokki.chatkiosk26.category.repository.CategoryRepository;
import io.github.cupokki.chatkiosk26.store.dto.StoreDto;
import io.github.cupokki.chatkiosk26.store.repository.StoreRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StoreService {

    private final StoreRepository storeRepository;

    public StoreDto.DetailResponse getStoreDetail(Long id) {

        return storeRepository.findDetailById(id)
                .orElseThrow(()-> new RuntimeException());
    }

}
