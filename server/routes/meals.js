const express = require("express");

const router = express.Router();

// Temporary Meal Storage
// This stores meals in server memory.
// We will replace this with a database later.

let meals = [
    {
        id: 1,
        name: "Chicken & Rice",
        calories: 600,
        protein: 50,
        carbs: 60,
        fat: 15
    },
    {
        id: 2,
        name: "Protein Oatmeal",
        calories: 450,
        protein: 35,
        carbs: 55,
        fat: 10
    }
];

// GET /api/meals
// Returns all meals

router.get("/", (req, res) => {
    res.json(meals);
});

// POST /api/meals
// Adds a new meal

router.post("/", (req, res) => {
    const newMeal = req.body;

    if (!newMeal.name) {
        return res.status(400).json({
            message: "Meal name is required"
        });
    }

    const meal = {
        id: Date.now(),
        name: newMeal.name,
        calories: Number(newMeal.calories),
        protein: Number(newMeal.protein),
        carbs: Number(newMeal.carbs),
        fat: Number(newMeal.fat)
    };

    meals.push(meal);

    res.status(201).json({
        message: "Meal created successfully",
        meal: meal
    });
});

// PUT /api/meals/:id
// Updates an existing meal

router.put("/:id", (req, res) => {
    const mealId = Number(req.params.id);

    const mealIndex = meals.findIndex(
        (meal) => meal.id === mealId
    );

    if (mealIndex === -1) {
        return res.status(404).json({
            message: "Meal not found"
        });
    }

    const updatedMeal = {
        id: mealId,
        name: req.body.name,
        calories: Number(req.body.calories),
        protein: Number(req.body.protein),
        carbs: Number(req.body.carbs),
        fat: Number(req.body.fat)
    };

    meals[mealIndex] = updatedMeal;

    res.json({
        message: "Meal updated successfully",
        meal: updatedMeal
    });
});

module.exports = router;