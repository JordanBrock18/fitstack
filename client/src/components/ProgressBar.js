/**
 * ==========================================================
 * Component: ProgressBar
 * ----------------------------------------------------------
 * Purpose:
 * Displays progress toward a nutrition goal.
 * ==========================================================
 */

function ProgressBar({
    value,
    goal,
    unit = ""
}) {

    // Calculate percentage
    const percentage = goal > 0
        ? Math.min(Math.round((value / goal) * 100), 100)
        : 0;

    // Calculate remaining amount
    const remaining = Math.max(goal - value, 0);

    // Determine progress status
    let status = "normal";

    if (value > goal) {
        status = "over";
    } else if (percentage >= 80) {
        status = "warning";
    }

    return (
        <div className="progress-container">

            {/* Progress Bar */}
            <div className="progress-bar">

                <div
                    className={`progress-fill ${status}`}
                    style={{
                        width: `${percentage}%`
                    }}
                />

            </div>

            {/* Progress Information */}
            <div className="progress-info">

                <span>
                    {value} {unit} / {goal} {unit}
                </span>

                <span>
                    {percentage}%
                </span>

            </div>

            {/* Remaining */}
            <p className="remaining">
                {remaining} {unit} remaining
            </p>

        </div>
    );
}

export default ProgressBar;