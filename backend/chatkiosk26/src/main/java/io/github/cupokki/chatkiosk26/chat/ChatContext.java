package io.github.cupokki.chatkiosk26.chat;

import java.util.List;

public record ChatContext (
        Long id,
        List<String> dialogues
) {
}
