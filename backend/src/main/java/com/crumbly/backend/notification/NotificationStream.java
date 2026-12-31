package com.crumbly.backend.notification;

import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Component
@EnableScheduling
public class NotificationStream {
    private final Map<Long, Set<SseEmitter>> connections = new ConcurrentHashMap<>();

    public SseEmitter subscribe(long userId) {
        var emitter = new SseEmitter(0L);
        connections.computeIfAbsent(userId, ignored -> ConcurrentHashMap.newKeySet()).add(emitter);
        Runnable remove = () -> connections.getOrDefault(userId, Set.of()).remove(emitter);
        emitter.onCompletion(remove);
        emitter.onTimeout(remove);
        emitter.onError(error -> remove.run());
        send(emitter, "connected", "ok");
        return emitter;
    }

    public void changed(long userId) {
        for (var emitter : connections.getOrDefault(userId, Set.of())) send(emitter, "notification", "changed");
    }

    @Scheduled(fixedRate = 25000)
    public void heartbeat() {
        connections.values().forEach(emitters -> emitters.forEach(emitter -> send(emitter, "heartbeat", "ok")));
    }

    private void send(SseEmitter emitter, String name, String value) {
        try {
            emitter.send(SseEmitter.event().name(name).data(value));
        } catch (IOException | IllegalStateException error) {
            emitter.complete();
        }
    }
}
