// React Imports
import { useEffect, useState } from "react";

// Data
import sampleMeals from "../data/sampleMeals";

// Utilities
import { calculateNutritionTotals } from "../utils/nutrition";
import {
    loadMeals,
    saveMeals
} from "../utils/storage";

/*************************************************
 * Custom Hook
 * Handles all meal-related state and logic.
 *************************************************/

function useMeals() {
/*************************************************
 * State
 *************************************************/
    // Store all meals
const [meals, setMeals] = useState(() => {
    const savedMeals = loadMeals();

    return savedMeals || sampleMeals;
});

const [editingMeal, setEditingMeal] = useState(null);

/*************************************************
 * Derived Data
 *************************************************/
const nutritionTotals = calculateNutritionTotals(meals);

/*************************************************
 * Effects
 *************************************************/
useEffect(() => {
    saveMeals(meals);
}, [meals]);

/*************************************************
 * Event Handlers
 *************************************************/

function handleAddMeal(newMeal) {
  setMeals((prevMeals) => [
    ...prevMeals,
    newMeal
  ]);
}

function handleDeleteMeal(id) {
    setMeals((prevMeals) =>
        prevMeals.filter((meal) => meal.id !== id)
    );
}

function handleEditMeal(meal) {
  setEditingMeal(meal);
}

function handleUpdateMeal(updateMeal) {
        setMeals((prevMeals) => 
            prevMeals.map((meal) => 
                meal.id === updateMeal.id
                    ? updateMeal
                    : meal
            )
        );

        setEditingMeal(null);
    }

/*************************************************
 * Public API
 *************************************************/
    return {
        meals,
        editingMeal,
        nutritionTotals,

        handleAddMeal,
        handleDeleteMeal,
        handleEditMeal,
        handleUpdateMeal
    };
}

export default useMeals;