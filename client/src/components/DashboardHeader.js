function DashboardHeader() {
  const currentHour = new Date().getHours();

  let greeting = "Good Evening";

  if (currentHour < 12) {
    greeting = "Good Morning";
  } else if (currentHour < 18) {
    greeting = "Good Afternoon";
  }

  return (
    <section className="dashboard-header">
      <h2>{greeting}, Jordan 👋</h2>

      <p>Stay consistent. Progress is earned one decision at a time.</p>
    </section>
  );
}

export default DashboardHeader;