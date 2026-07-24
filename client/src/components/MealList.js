function MealList({ meals }) {
    return (
        <div className="meal-list">
            <h2>Today's Meals</h2>

            {meals.map((meal) => (
                <div className="meal-card" key={meal.id}>
                    <h3>{meal.name}</h3>

                    <p>{meal.calories} kcal</p>

                    <p>
                        P: {meal.protein}g |
                        C: {meal.carbs}g |
                        F: {meal.fat}g
                    </p>
                </div>
            ))}
        </div>
    );
}

export default MealList;