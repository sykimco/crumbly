package com.crumbly.backend.common;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.io.ByteArrayInputStream;
import java.io.IOException;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.catchThrowableOfType;

class JpegPhotoTest {

    @Test
    void JPEG를_읽는다() throws IOException {
        byte[] jpeg = {(byte) 0xFF, (byte) 0xD8, (byte) 0xFF, 0};

        assertThat(JpegPhoto.read(new ByteArrayInputStream(jpeg))).isEqualTo(jpeg);
    }

    @Test
    void JPEG가_아닌_파일은_받지_않는다() {
        assertThat(failReading("<svg onload=alert(1)>".getBytes())).isEqualTo(HttpStatus.UNSUPPORTED_MEDIA_TYPE);
    }

    @Test
    void 너무_큰_사진은_받지_않는다() {
        assertThat(failReading(new byte[JpegPhoto.MAX_BYTES + 1])).isEqualTo(HttpStatus.CONTENT_TOO_LARGE);
    }

    private static HttpStatus failReading(byte[] body) {
        var error = catchThrowableOfType(
            ResponseStatusException.class, () -> JpegPhoto.read(new ByteArrayInputStream(body)));
        return HttpStatus.valueOf(error.getStatusCode().value());
    }
}
