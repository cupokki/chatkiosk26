package io.github.cupokki.chatkiosk26.store.controller;

import io.github.cupokki.chatkiosk26.store.service.StoreService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/stores")
@RequiredArgsConstructor
@Slf4j
public class StoreController {

    private final StoreService storeService;

    /**
     * 전체 활성 매장 목록 조회
     * @param storeId
     * @return
     */
    @GetMapping("/{storeId}")
    public ResponseEntity<?> getStoreDetail(@PathVariable Long storeId) {
        var detail = storeService.getStoreDetail(storeId);
        return ResponseEntity.ok(detail);
    }


    /**
     * LangChain 대화형 장바구니 액션
     * @param storeId
     * @return
     */
    @PostMapping("/{storeId}/chat")
    public ResponseEntity<?> chat(@PathVariable String storeId) {
//        storeService.chat(storeId);
        return ResponseEntity.ok().build();
    }

}

