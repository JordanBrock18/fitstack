/*************************************************
 * Local Storage Utilities
 * Handles saving and loading application data.
 *************************************************/

const STORAGE_KEY = "fitstack-meals";

/**
 * Loads meals from local storage.
 * 
 * @returns {Array|null}
 * Returns an array of mels, or null if none exist.
 */
export function loadMeals() {
        try {
            const savedMeals = localStorage.getItem(STORAGE_KEY);

            if (!savedMeals) {
                return null;
            }

            return JSON.parse(savedMeals);
        } catch (error) {
            console.error("Failed to load meals:", error)
            return null;
        }
    }           

/**
 * Saves meals to local storage.
 * 
 * @param {Array} meals
 * Meals to save.
 */

export function saveMeals(meals) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(meals)
        );
    } catch (error) {
        console.error("Failed to save meals:", error);
    }    
}
