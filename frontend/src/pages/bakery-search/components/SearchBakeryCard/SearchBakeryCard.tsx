type SearchBakeryCardProps = {
  name: string;
  rating: string;
  reviews: number;
  category: string;
};

function SearchBakeryCard({
  name,
  rating,
  reviews,
  category,
}: SearchBakeryCardProps) {
  return (
    <article className="search-bakery-card">
      <div className="search-bakery-image">
        이미지
      </div>

      <div className="search-bakery-info">
        <h3>{name}</h3>
        <p>☆ {rating} ({reviews})</p>
        <span>{category}</span>
      </div>
    </article>
  );
}

export default SearchBakeryCard;