import "./styles/App.css";
import Header from "./components/Header/Header.tsx";
import MealCard from "./components/MealCard/MealCard.tsx";
import MealForm from "./components/MealForm/MealForm.tsx";
import MealList from "./components/MealList/MealList.tsx";

function App() {
  return (
    <main>
      <Header title="Meal Planner" />
      <p>Plane deine Mahlzeiten für die Woche.</p>
      <MealCard />
      <MealForm />
      <MealList />
    </main>
  );
}

export default App;
