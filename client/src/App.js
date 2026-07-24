// React Imports
import { useState } from "react";

// Styling
import "./App.css";

// Component Imports
import AddMealForm from "./components/AddMealForm";
import Button from "./components/Button";
import DashboardHeader from "./components/DashboardHeader";
import MealList from "./components/MealList";
import Navbar from "./components/Navbar";
import SummaryCard from "./components/SummaryCard";

// Data Imports
import sampleMeals from "./data/sampleMeals";

// Utility Imports
import { calculateNutritionTotals } from "./utils/nutrition";

/*************************************************
 * Application State
 *************************************************/


function App() {

// Store all meals
const [meals, setMeals] = useState(sampleMeals);

// Calculate dashboard totals from meals
const nutritionTotals = calculateNutritionTotals(meals);

  // Render the application's main dashboard
  return (
    <div className="App">
      <Navbar />

      <main>
        <DashboardHeader />

        <Button>Add Meal</Button>

        <AddMealForm />

        <div className="card-grid">
          <SummaryCard 
            title="Calories" 
            value={nutritionTotals.calories} 
            unit=" kcal" 
          />
          <SummaryCard
            title="Protein" 
            value={nutritionTotals.protein} 
            unit=" g" 
          />
          <SummaryCard 
            title="Carbs" 
            value={nutritionTotals.carbs} 
            unit=" g" 
          />
          <SummaryCard 
            title="Fats" 
            value={nutritionTotals.fat} 
            unit=" g" 
          />

        </div>

        
      <MealList meals={meals} />

      </main>
    </div>
  );
}

export default App;