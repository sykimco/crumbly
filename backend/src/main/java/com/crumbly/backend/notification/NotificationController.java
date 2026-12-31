package com.crumbly.backend.notification;

import com.crumbly.backend.auth.GoogleAccountService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    private final NotificationService notifications;
    private final NotificationStream stream;
    private final GoogleAccountService accounts;

    public NotificationController(NotificationService notifications, NotificationStream stream, GoogleAccountService accounts) {
        this.notifications = notifications;
        this.stream = stream;
        this.accounts = accounts;
    }

    @GetMapping
    public List<NotificationResponse> list(@AuthenticationPrincipal OidcUser user) {
        return notifications.list(accounts.getCurrent(user).id());
    }

    @GetMapping("/unread-count")
    public long unreadCount(@AuthenticationPrincipal OidcUser user) {
        return notifications.unreadCount(accounts.getCurrent(user).id());
    }

    @GetMapping(path = "/stream", produces = "text/event-stream")
    public SseEmitter stream(@AuthenticationPrincipal OidcUser user) {
        return stream.subscribe(accounts.getCurrent(user).id());
    }

    @PutMapping("/{notificationId}/read")
    public void read(@AuthenticationPrincipal OidcUser user, @PathVariable long notificationId) {
        notifications.markRead(accounts.getCurrent(user).id(), notificationId);
    }
}
