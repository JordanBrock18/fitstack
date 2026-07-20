import "./App.css";

import DashboardHeader from "./components/DashboardHeader";
import Navbar from "./components/Navbar";
import SummaryCard from "./components/SummaryCard";

function App() {
  return (
    <div className="App">
      <Navbar />

      <main>
        <DashboardHeader />

        <div className="card-grid">
          <SummaryCard title="Calories" value="0" unit=" kcal" />
          <SummaryCard title="Protein" value="0" unit=" g" />
          <SummaryCard title="Carbs" value="0" unit=" g" />
          <SummaryCard title="Fats" value="0" unit=" g" />
        </div>
      </main>
    </div>
  );
}

export default App;