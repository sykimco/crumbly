package com.crumbly.backend.common;

import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.io.InputStream;
import java.time.Duration;

/** 올린 사진을 검사해서 읽고, 저장한 사진을 돌려준다. */
public final class JpegPhoto {

    /** 화면이 줄여서 보내므로 이보다 큰 사진은 받지 않는다. */
    static final int MAX_BYTES = 2 * 1024 * 1024;

    private JpegPhoto() {
    }

    public static byte[] read(InputStream body) throws IOException {
        // 한도보다 1바이트만 더 읽어서, 아주 큰 파일을 보내도 메모리에 모두 올리지 않는다.
        byte[] image = body.readNBytes(MAX_BYTES + 1);
        if (image.length > MAX_BYTES) {
            throw new ResponseStatusException(HttpStatus.CONTENT_TOO_LARGE, "사진은 2MB까지 올릴 수 있습니다.");
        }
        if (!isJpeg(image)) {
            throw new ResponseStatusException(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "JPEG 사진만 올릴 수 있습니다.");
        }
        return image;
    }

    /** 사진이 바뀌면 주소도 바뀌므로 오래 저장해도 된다. 비공개 사진이 있어서 브라우저에만 저장하게 한다. */
    public static ResponseEntity<byte[]> respond(byte[] image) {
        return ResponseEntity.ok()
            .contentType(MediaType.IMAGE_JPEG)
            .cacheControl(CacheControl.maxAge(Duration.ofDays(365)).cachePrivate())
            .body(image);
    }

    /** 요청에 적힌 형식은 믿을 수 없으므로 파일의 첫 세 바이트를 본다. */
    private static boolean isJpeg(byte[] image) {
        return image.length > 3 && (image[0] & 0xFF) == 0xFF && (image[1] & 0xFF) == 0xD8 && (image[2] & 0xFF) == 0xFF;
    }
}
