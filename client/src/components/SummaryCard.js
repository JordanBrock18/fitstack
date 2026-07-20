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