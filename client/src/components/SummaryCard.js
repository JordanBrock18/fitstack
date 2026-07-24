/**
 * ==========================================================
 * Component: SummaryCard
 * ----------------------------------------------------------
 * Purpose:
 * Displays a single nutrition summary card on the dashboard.
 *
 * Props:
 * - title (string): Name of the metric (Calories, Protein...)
 * - value (number): Current value to display
 * - unit (string): Unit displayed after the value
 *
 * Used In:
 * App.js
 *
 * Author:
 * Jordan Brock
 *
 * Created:
 * Sprint 3
 * ==========================================================
 */

function SummaryCard({ title, value, unit }) {
    return (
        <div className="summary-card">
            <h3>{title}</h3>

            <h1>
                {value}
                <span>{unit}</span>
            </h1>
        </div>

    );
}

export default SummaryCard;