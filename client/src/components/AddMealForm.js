import { useState } from "react";

function AddMealForm() {
    const [mealName, setMealName] = useState("");

    return (
        <div className="meal-form">
            <h2>Add Meal</h2>

            <input
                type="text"
                placeholder="Meal Name"
                value={mealName}
                onChange={(event) => setMealName(event.target.value)}
            />

            <p>Preview: {mealName}</p>
        </div>

    );
}

export default AddMealForm;