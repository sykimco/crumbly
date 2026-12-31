package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.client.PublicBakeryClient;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import org.junit.jupiter.api.Test;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class BakerySyncJobTest {
    private final PublicBakeryClient client = mock(PublicBakeryClient.class);
    private final BakerySyncService service = mock(BakerySyncService.class);
    private final BakeryRepository repository = mock(BakeryRepository.class);
    private final BakerySyncJob job = new BakerySyncJob(client, service, repository);

    @Test
    void failedPageFetchDoesNotStartPersistence() {
        when(client.isConfigured()).thenReturn(true);
        when(client.fetchOpenBakeries()).thenThrow(new IllegalStateException("끝까지 받지 못했습니다"));

        job.sync();

        verify(service, never()).sync(any());
    }
}
