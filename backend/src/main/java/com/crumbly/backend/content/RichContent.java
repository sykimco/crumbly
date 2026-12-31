package com.crumbly.backend.content;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

import java.util.HashSet;
import java.util.Set;

/** 편집기(Tiptap)가 만든 서식 있는 글(JSON)을 읽는다. */
@Component
public class RichContent {

    private static final int MAX_IMAGES = 30;
    /** 목록 카드에 보이는 만큼의 글자 수 */
    private static final int PREVIEW_LENGTH = 300;

    private final JsonMapper jsonMapper;

    public RichContent(JsonMapper jsonMapper) {
        this.jsonMapper = jsonMapper;
    }

    /** 대표 사진과 본문에 넣은 사진의 번호. content와 coverImageId는 없으면 null이다. */
    public Set<Long> readImageIds(String content, Long coverImageId) {
        var ids = new HashSet<Long>();
        if (content != null) collectImageIds(readDocument(content), ids);
        if (coverImageId != null) ids.add(coverImageId);
        if (ids.size() > MAX_IMAGES) throw badRequest("사진은 %d장까지 넣을 수 있습니다.".formatted(MAX_IMAGES));
        return ids;
    }

    /** 목록에 미리 보여줄 앞부분 */
    public static String preview(String text) {
        return text.length() <= PREVIEW_LENGTH ? text : text.substring(0, PREVIEW_LENGTH);
    }

    /** 본문 사진은 편집기가 {"type":"photo","attrs":{"imageId":1}} 모양으로 넣는다. */
    private static void collectImageIds(JsonNode node, Set<Long> ids) {
        if ("photo".equals(node.path("type").asString(""))) ids.add(node.path("attrs").path("imageId").asLong(0));
        node.path("content").forEach(child -> collectImageIds(child, ids));
    }

    /** 읽을 때 편집기가 열 수 있는 문서인지 겉모양만 확인한다. 허용하지 않는 서식은 화면이 그리지 않는다. */
    private JsonNode readDocument(String content) {
        try {
            JsonNode document = jsonMapper.readTree(content);
            if ("doc".equals(document.path("type").asString(""))) return document;
        } catch (JacksonException exception) {
            // 아래에서 같은 응답을 준다.
        }
        throw badRequest("글 형식이 올바르지 않습니다.");
    }

    private static ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}
