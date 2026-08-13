/**
 * ======================================================
 * Component: DashboardOverview
 * Purpose:
 * Displays today's nutrition summary using reusable
 * SummaryCard components.
 * ======================================================
 */

import SummaryCard from "./SummaryCard";

function DashboardOverview({
    nutritionTotals,
    goals
}) {

    const dashboardItems = [
        {
            title: "Calories",
            key: "calories",
            unit: "kcal",
            goal: goals.calories,
            icon: "🔥"
        },
        {
            title: "Protein",
            key: "protein",
            unit: "g",
            goal: goals.protein,
            icon: "💪"
        },
        {
            title: "Carbs",
            key: "carbs",
            unit: "g",
            goal: goals.carbs,
            icon: "🍚"
        },
        {
            title: "Fat",
            key: "fat",
            unit: "g",
            goal: goals.fat,
            icon: "🥑"
        }
    ];

    return (
        <div className="card-grid">

            {dashboardItems.map((item) => (

                <div
                    className="dashboard-card"
                    key={item.key}
                >

                    <SummaryCard
                        title={item.title}
                        value={nutritionTotals[item.key]}
                        unit={item.unit}
                        goal={item.goal}
                        icon={item.icon}
                    />

                </div>

            ))}

        </div>
    );
}

export default DashboardOverview;