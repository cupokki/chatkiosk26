package io.github.cupokki.chatkiosk26.store.repository;

import io.github.cupokki.chatkiosk26.store.Store;
import io.github.cupokki.chatkiosk26.store.dto.StoreDto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StoreRepository extends JpaRepository<Store, Long> {

    Optional<StoreDto.DetailResponse> findDetailById(Long id);

    Optional<Store> findById(Long id);
}

