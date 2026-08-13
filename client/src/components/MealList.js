// Button Import
import Button from "./Button";

function MealList({ 
    meals,
    onDeleteMeal,
    onEditMeal 
}) 
{
 if (meals.length === 0) {
    return (
        <div className="meal-list">
            <h2>Today's Meals</h2>
            <p>No meals added yet.</p>
        </div>
    );
 }
    return (
        <div className="meal-list">
            <h2>Today's Meals</h2>

            {meals.map((meal) => (

                <div 
                    className="meal-card" 
                    key={meal.id}
                    >

                    <h3>{meal.name}</h3>

                    <p>{meal.calories} kcal</p>

                    <p>
                        P: {meal.protein}g |
                        C: {meal.carbs}g |
                        F: {meal.fat}g
                    </p>

                    <Button
                        onClick={() => onEditMeal(meal)}
                    >
                        Edit
                    </Button>

                    <Button
                        onClick={() => onDeleteMeal(meal.id)}
                    >
                    
                        Delete
                    </Button>

                </div>
            ))}
        </div>
    );
}

export default MealList;