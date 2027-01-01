"""Emit deterministic SQL for a fresh, migrated performance-only database.

All counts are assumptions until replaced with an observed, permitted bakery count.
"""
import argparse
import random
import sys


def emit(sql):
    sys.stdout.write(sql + "\n")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--seed", type=int, default=20261230)
    parser.add_argument("--bakeries", type=int, default=19170)
    parser.add_argument("--users", type=int, default=100)
    parser.add_argument("--courses", type=int, default=300)
    parser.add_argument("--reviews", type=int, default=500)
    parser.add_argument("--posts", type=int, default=200)
    args = parser.parse_args()
    if min(args.bakeries, args.users, args.courses, args.reviews, args.posts) < 2:
        parser.error("all counts must be at least 2")
    if args.reviews > args.bakeries * args.users:
        parser.error("too many unique reviews")
    rng = random.Random(args.seed)
    # Read-only local DB aggregate at baseline: 19,170 bakeries, 19,168 open.
    region_counts = [
        ("경기", 4260), ("서울", 4196), ("경남", 1255), ("부산", 1158),
        ("경북", 1050), ("대구", 956), ("충남", 845), ("강원", 686),
        ("인천", 669), ("전남", 658), ("전북", 614), ("제주", 614),
        ("대전", 611), ("충북", 584), ("광주", 511), ("울산", 363), ("세종", 140),
    ]
    regions = [name for name, count in region_counts for _ in range(count)]
    emit("START TRANSACTION;")
    for i in range(1, args.bakeries + 1):
        region = regions[(i - 1) % len(regions)]
        closed = "NOW()" if args.bakeries == 19170 and i > 19168 else "NULL"
        emit(f"INSERT INTO bakery (id,name,address,district,latitude,longitude,region,is_franchise,closed_at) VALUES ({i},'성능빵집 {i}','{region} 시험로 {i}','중구',{36.0 + i % 1000 / 10000:.7f},{127.0 + i % 1000 / 10000:.7f},'{region}',FALSE,{closed});")
    for i in range(1, args.users + 1):
        emit(f"INSERT INTO users (id,email,name,nickname) VALUES ({i},'perf{i}@example.invalid','성능 사용자 {i}','성능친구{i}');")
        emit(f"INSERT INTO user_social_account (provider,provider_user_id,user_id) VALUES ('google','perf-{i}',{i});")
    for i in range(1, args.courses + 1):
        owner = (i - 1) % args.users + 1
        emit(f"INSERT INTO course (id,user_id,title,description,transportation,estimated_minutes,is_public,status) VALUES ({i},{owner},'성능 코스 {i}','빵집 두 곳을 방문하는 코스','WALK',45,TRUE,'PUBLISHED');")
        first = (i - 1) % args.bakeries + 1
        second = i % args.bakeries + 1
        for order, bakery in ((1, first), (2, second)):
            emit(f"INSERT INTO course_bakery (course_id,bakery_id,visit_order) VALUES ({i},{bakery},{order});")
    reviews = rng.sample(range(args.users * args.bakeries), args.reviews)
    for i, pair in enumerate(reviews, 1):
        user, bakery = divmod(pair, args.bakeries)
        emit(f"INSERT INTO review (id,user_id,bakery_id,rating,review_content) VALUES ({i},{user + 1},{bakery + 1},{1 + i % 5},'성능 리뷰 {i}');")
    for i in range(1, args.posts + 1):
        user = (i - 1) % args.users + 1
        emit(f"INSERT INTO user_post (id,user_id,title,content,plain_text,created_at) VALUES ({i},{user},'성능 글 {i}','{{\"type\":\"doc\",\"content\":[]}}','성능 본문 {i}',NOW());")
    for i in range(1, args.posts * 3 + 1):
        post = (i - 1) % args.posts + 1
        user = i % args.users + 1
        emit(f"INSERT INTO user_post_comment (id,post_id,user_id,content,created_at) VALUES ({i},{post},{user},'성능 댓글 {i}',NOW());")
    for i in range(1, args.courses + 1):
        user = i % args.users + 1
        emit(f"INSERT INTO course_comment (id,course_id,user_id,content,created_at) VALUES ({i},{i},{user},'성능 코스 댓글 {i}',NOW());")
    for user in range(1, args.users + 1):
        following = user % args.users + 1
        emit(f"INSERT INTO user_follow (follower_id,following_id) VALUES ({user},{following});")
    for i in range(1, args.posts + 1):
        actor = i % args.users + 1
        recipient = (actor % args.users) + 1
        emit(f"INSERT INTO notification (recipient_id,actor_id,type,target_id) VALUES ({recipient},{actor},'POST_LIKE',{i});")
    emit("COMMIT;")


if __name__ == "__main__":
    main()
