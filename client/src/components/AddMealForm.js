/**
 * ======================================================
 * Component: AddMealForm
 * Purpose:
 * Collects meal information from the user.
 * Supports both adding new meals and editing existing ones.
 * ======================================================
 */

// Imports
import { useEffect, useState } from "react";
import Button from "./Button";

// Component
function AddMealForm({
    onAddMeal,
    onUpdateMeal,
    editingMeal,
    onFinish
}) {
    /********************************************
     * State
     ********************************************/

    const [mealName, setMealName] = useState("");
    const [calories, setCalories] = useState("");
    const [protein, setProtein] = useState("");
    const [carbs, setCarbs] = useState("");
    const [fat, setFat] = useState("");

    /********************************************
     * Effects
     ********************************************/

    useEffect(() => {
        if (editingMeal) {
            setMealName(editingMeal.name);
            setCalories(editingMeal.calories);
            setProtein(editingMeal.protein);
            setCarbs(editingMeal.carbs);
            setFat(editingMeal.fat);
        } else {
            resetForm();
        }
    }, [editingMeal]);

    /********************************************
     * Helper Functions
     ********************************************/

    function resetForm() {
        setMealName("");
        setCalories("");
        setProtein("");
        setCarbs("");
        setFat("");
    }

    /********************************************
     * Event Handlers
     ********************************************/

    function handleSubmit(event) {
        event.preventDefault();

        if (
            mealName.trim() === "" ||
            calories === "" ||
            protein === "" ||
            carbs === "" ||
            fat === ""
        ) {
            alert("Please complete all fields.");
            return;
        }

        const meal = {
            id: editingMeal ? editingMeal.id : Date.now(),
            name: mealName.trim(),
            calories: Number(calories),
            protein: Number(protein),
            carbs: Number(carbs),
            fat: Number(fat)
        };

        if (editingMeal) {
            onUpdateMeal(meal);
        } else {
            onAddMeal(meal);
        }
        resetForm();
        onFinish();
    }

    /********************************************
     * Render
     ********************************************/

    return (
        <form className="meal-form" onSubmit={handleSubmit}>
            <h2>{editingMeal ? "Edit Meal" : "Add Meal"}</h2>

        <div className="form-group">
            <label htmlFor="mealName">
                Meal Name
            </label>

            <input
                id="mealName"
                type="text"
                value={mealName}
                onChange={(event) => setMealName(event.target.value)}
            />
            {mealName.trim() === "" && (
            <small className="error">
                Meal name is required.
            </small>
        )}

        </div>

        <div className="form-group">
            <label htmlFor="calories">
                Calories
            </label>

            <input
                id="calories"
                type="number"
                value={calories}
                onChange={(event) => setCalories(event.target.value)}
            />

        </div>

        <div className="form-group">
            <label htmlFor="protein">
                Protein
            </label>

            <input
                id="protein"
                type="number"
                value={protein}
                onChange={(event) => setProtein(event.target.value)}
            />

        </div>

        <div className="form-group">
            <label htmlFor="carbs">
                Carbs
            </label>

            <input
                id="carbs"
                type="number"
                value={carbs}
                onChange={(event) => setCarbs(event.target.value)}
            />

        </div>

        <div className="form-group">
            <label htmlFor="fat">
                Fat
            </label>

            <input
                id="fat"
                type="number"
                value={fat}
                onChange={(event) => setFat(event.target.value)}
            />

        </div> 

            <Button type="submit">
                {editingMeal ? "Update Meal" : "Save Meal"}
            </Button>

            <Button
                type="button"
                onclick={onFinish}
            >
                Cancel
            </Button>

            <div className="meal-preview">
                <h3>{mealName || "Meal Name"}</h3>

                <p>{calories || 0} Calories</p>

                <p>
                    Protein: {protein || 0}g •
                    Carbs: {carbs || 0}g •
                    Fat: {fat || 0}g
                </p>
            </div>
        </form>
    );
}

export default AddMealForm;