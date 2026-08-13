/**
 * ==========================================================
 * Component: SummaryCard
 * ----------------------------------------------------------
 * Purpose:
 * Displays a single nutrition summary card on the dashboard.
 * ==========================================================
 */

import ProgressBar from "./ProgressBar";

function SummaryCard({
    title,
    value,
    unit = "",
    icon,
    goal
}) {

    return (
        <div className="summary-card">

            {/* Card Header */}
            <div className="summary-card-header">

                <span className="summary-card-icon">
                    {icon}
                </span>

                <h3>{title}</h3>

            </div>

            {/* Current Value */}
            <div className="summary-card-value">
                {value} {unit}
            </div>

            {/* Goal */}
            <div className="summary-card-goal">
                Goal: {goal} {unit}
            </div>

            {/* Progress */}
            <ProgressBar
                value={value}
                goal={goal}
                unit={unit}
            />

        </div>
    );
}

export default SummaryCard;