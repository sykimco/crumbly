package com.crumbly.backend.notification;

/**
 * 관리자가 한 일을 회원에게 알리는 문장. 어느 관리자인지는 회원에게 보여주지 않는다.
 *
 * @param sourceId 같은 일을 두 번 알리지 않으려고 쓰는 기록 번호
 */
public record AdminNotice(long recipientId, long adminId, NotificationType type, long sourceId, String message) {
}
