type MealCardProps = {
  title: string;
  calories: number;
};

function MealCard({ title, calories }: MealCardProps) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{calories}</p>
    </article>
  );
}

export default MealCard;
