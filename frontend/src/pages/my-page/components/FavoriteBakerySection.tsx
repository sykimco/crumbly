import { Link } from "react-router"
import ImageCard from "../../../shared/components/ImageCard/ImageCard"
import styles from './FavoriteBakerySection.module.css'
import ContentSection from "../../../shared/components/ContentSection/ContentSection"
import type { FavoriteBakeryCardItem } from "../types"


type FavoriteBakerySectionProps = {
    bakeries: FavoriteBakeryCardItem[]
}
function FavoriteBakerySection({
    bakeries
}: FavoriteBakerySectionProps) {
    return(
        <ContentSection
            title="찜한 빵집"
            morePath="/mypage/favorites"
        >
            <ul className={styles.grid}>
                {bakeries.map((bakery)=>(
                    <li key={bakery.id}>
                        <ImageCard
                            imageSrc={bakery.imageSrc}
                            imageAlt={bakery.name}
                            overlay={
                                <button
                                    className={styles.favoriteButton}
                                    type='button'
                                    aria-label={`${bakery.name} 찜 해제`}>
                                        ♥
                                    </button>
                            }
                            >
                                <h3>
                                    <Link to={`/bakery/${bakery.id}`}>
                                        {bakery.name}
                                    </Link>
                                </h3>
                                <p>{bakery.description}</p>
                                <ul className={styles.tags}>
                                    {bakery.tags.map((tag=>(
                                        <li key={tag}>#{tag}</li>
                                    )))}
                                </ul>
                            </ImageCard>
                    </li>
                ))}
            </ul>

        </ContentSection>
    )
}

export default FavoriteBakerySection