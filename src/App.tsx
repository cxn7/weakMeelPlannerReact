import "./styles/App.css";
import Header from "./components/Header/Header";
import MealCard from "./components/MealCard/MealCard";
import MealForm from "./components/MealForm/MealForm";
import MealList from "./components/MealList/MealList";
import { useState } from "react";

function App() {
  const [meals, setMeals] = useState([
    {
      title: "Pizza",
      calories: 850,
    },
    {
      title: "Lasagne",
      calories: 1000,
    },
  ]);

  function addMeal(title: string) {
    const newMeal = {
      title: title,
      calories: 900,
    };

    setMeals([...meals, newMeal]);
  }

  return (
    <main>
      <Header title="Meal Planner" />

      <p>Plane deine Mahlzeiten für die Woche.</p>

      <MealForm onAddMeal={addMeal} />

      {meals.map((meal) => (
        <MealCard title={meal.title} calories={meal.calories} />
      ))}
      <MealList />
    </main>
  );
}

export default App;
