/**
 * ======================================================
 * Nutrition Utility Functions
 * ------------------------------------------------------
 * Purpose:
 * Contains helper functions used to calculate
 * nutrition values throughout the application.
 *
 * Current Functions:
 * - calculateNutritionTotals()
 *
 * Author:
 * Jordan Brock
 *
 * Sprint:
 * 7
 * ======================================================
 */

export function calculateNutritionTotals(meals) {
     const totals = {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0
     };

    meals.forEach((meal) => {
        totals.calories += meal.calories;
        totals.protein += meal.protein;
        totals.carbs += meal.carbs;
        totals.fat += meal.fat;
    });

    return totals;

}