import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getBakeryDetail } from "../../features/bakery/api";
import type { BakeryDetail } from "../../features/bakery/types";
import styles from "./BakeryDetailPage.module.css";

function BakeryDetailPage() {
  const { bakeryId } = useParams();

  const [bakery, setBakery] = useState<BakeryDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBakeryDetail() {
      if (!bakeryId) {
        setError("빵집 정보를 찾을 수 없습니다.");
        setIsLoading(false);
        return;
      }

      try {
        const data = await getBakeryDetail(
          Number(bakeryId),
          controller.signal
        );

        setBakery(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("빵집 정보를 불러오지 못했습니다.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadBakeryDetail();

    return () => controller.abort();
  }, [bakeryId]);

  if (isLoading) {
    return <p>불러오는 중...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!bakery) {
    return <p>빵집 정보가 없습니다.</p>;
  }

  return (
    <div className={styles.detailPage}>
      <section className={styles.mainArea}>
        <div className={styles.imageArea}>
          <div
            className={styles.mainImage}
            style={
              bakery.imageUrl
                ? { backgroundImage: `url(${bakery.imageUrl})` }
                : undefined
            }
          >
            {!bakery.imageUrl && "이미지"}
          </div>

          <div className={styles.badgeList}>
            <span>#유명한</span>
            <span>#베이커리</span>
          </div>

          <h1>{bakery.name}</h1>

          <div className={styles.summaryInfo}>
            <span>★ 4.8</span>
            <span>리뷰 2,451</span>
            <span>1.2km</span>
          </div>
        </div>

        <div className={styles.actionArea}>
          <div className={styles.actionButtons}>
            <button type="button">
              저장하기
            </button>

            <button type="button">
              공유하기
            </button>
          </div>

          <button
            type="button"
            className={styles.courseButton}
          >
            내 코스에 추가
          </button>

          <div className={styles.infoCard}>
            <h2>기본 정보</h2>

            <div className={styles.infoItem}>
              <strong>영업시간</strong>
              <span>08:00 - 22:00</span>
            </div>

            <div className={styles.infoItem}>
              <strong>전화번호</strong>
              <span>{bakery.phoneNumber ?? "-"}</span>
            </div>

            <div className={styles.infoItem}>
              <strong>주소</strong>
              <span>{bakery.address}</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.reviewArea}>
        <div>
          <h2>리뷰</h2>
          <p>방문자들의 리뷰를 확인해보세요.</p>
        </div>

        <button
          type="button"
          className={styles.reviewButton}
        >
          리뷰 전체보기 &gt;
        </button>
      </section>
    </div>
  );
}

export default BakeryDetailPage;