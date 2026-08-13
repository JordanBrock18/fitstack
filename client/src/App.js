// React Imports

import { useState } from "react";
import "./App.css";

// Component Imports
import AddMealForm from "./components/AddMealForm";
import Button from "./components/Button";
import DashboardHeader from "./components/DashboardHeader";
import DashboardOverview from "./components/DashboardOverview";
import MealList from "./components/MealList";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import SortMenu from "./components/SortMenu";

// Hooks
import useMeals from "./hooks/useMeals";

// Data Imports Goals
import goals from "./data/goals";
// Utility Imports

/*************************************************
 * Application State
 *************************************************/


function App() {

  const [showMealForm, setShowMealForm] = useState(false);
    function handleFinishMeal() {
      setShowMealForm(false);
    }

  const {
    meals,
    editingMeal,
    nutritionTotals,

    handleAddMeal,
    handleDeleteMeal,
    handleEditMeal: startEditingMeal,
    handleUpdateMeal

  } = useMeals();

    function handleEditMeal(meal) {
      startEditingMeal(meal);
      setShowMealForm(true);
    }

/*************************************************
 * Search & Sort State
 *************************************************/

  const [searchText, setSearchText] = useState("");

  const [sortOption, setSortOption] =
    useState("name");

/*************************************************
 * Derived Data
 *************************************************/
  const filteredMeals =
    meals.filter((meal) =>
      meal.name
        .toLowerCase()
        .includes(
          searchText.toLowerCase()
        )
    );

  /*************************************************
 * Sort Meals
 *************************************************/
  const sortedMeals = [...filteredMeals];

  sortedMeals.sort((a, b) => {
    if (sortOption === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortOption === "calories") {
      return a.calories - b.calories;
    }

    if (sortOption === "protein") {
      return a.protein - b.protein;
    }

    if (sortOption === "carbs") {
      return a.carbs - b.carbs;
    }

    if (sortOption === "fat") {
      return a.fat - b.fat;
    }

return 0;

  });

/*************************************************
 * Hooks
 *************************************************/

  // Render the application's main dashboard
  return (
    <div className="App">
      <Navbar />

      <main>
        <section className="dashboard-section">
          <DashboardHeader />
        </section>

        <Button onClick={() => setShowMealForm(!showMealForm)}>
          {showMealForm ? "Cancel" : "Add Meal"}
        </Button>

      {showMealForm && (
        <section className="dashboard-section">
          <AddMealForm
            onAddMeal={handleAddMeal}
            onUpdateMeal={handleUpdateMeal}
            editingMeal={editingMeal}
            onFinish={handleFinishMeal}
          />
        </section>
      )}

        <section className="dashboard-section">
          <DashboardOverview
            nutritionTotals={nutritionTotals}
            goals={goals}
          />
        </section>

        <section className="dashboard-section">
          <SearchBar
            value={searchText}
            onChange={setSearchText}
          />
        </section>

        <section className="dashboard-section">
          <SortMenu
            value={sortOption}
            onChange={setSortOption}
          />
        </section>

        <section className="dashboard-section">
          <MealList 
            meals={sortedMeals}
            onDeleteMeal={handleDeleteMeal}
            onEditMeal={handleEditMeal} 
          />
        </section>

      </main>
    </div>
  );
}

export default App;