package com.crumbly.backend.notification;

public interface NotificationSink {
    void record(NotificationEvent event);

    void notice(AdminNotice notice);
}
