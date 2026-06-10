import { useState } from "react";

type MealFormProps = {
  onAddMeal: (title: string) => void;
};

function MealForm({ onAddMeal }: MealFormProps) {
  const [title, setTitle] = useState("");

  function handleSubmit() {
    onAddMeal(title);
    setTitle("");
  }

  return (
    <>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <p>{title}</p>

      <button onClick={handleSubmit}>Add Meal</button>
    </>
  );
}

export default MealForm;
