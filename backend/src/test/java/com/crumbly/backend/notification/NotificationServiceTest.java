package com.crumbly.backend.notification;

import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class NotificationServiceTest {
    private final NamedParameterJdbcTemplate jdbc = mock(NamedParameterJdbcTemplate.class);
    private final NotificationStream stream = mock(NotificationStream.class);
    private final NotificationService service = new NotificationService(jdbc, stream);

    @Test
    void 자기_행동은_알리지_않는다() {
        service.record(new NotificationEvent(1, 1, NotificationType.FOLLOW, 1, null));
        verify(jdbc, never()).update(anyString(), any(MapSqlParameterSource.class));
    }

    @Test
    void 새_알림은_커밋한_뒤에만_전달한다() {
        when(jdbc.update(anyString(), any(MapSqlParameterSource.class))).thenReturn(1);
        TransactionSynchronizationManager.initSynchronization();
        try {
            service.record(new NotificationEvent(1, 2, NotificationType.COURSE_LIKE, 3, null));
            verify(stream, never()).changed(1);
            TransactionSynchronizationManager.getSynchronizations().forEach(sync -> sync.afterCommit());
            verify(stream).changed(1);
        } finally {
            TransactionSynchronizationManager.clearSynchronization();
        }
    }

    @Test
    void 중복_알림은_다시_전달하지_않는다() {
        when(jdbc.update(anyString(), any(MapSqlParameterSource.class))).thenReturn(0);
        service.record(new NotificationEvent(1, 2, NotificationType.FOLLOW, 2, null));
        verify(stream, never()).changed(1);
    }
}
