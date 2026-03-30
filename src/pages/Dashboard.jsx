import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [score, setScore] = useState("");
  const [scores, setScores] = useState([]);
  const [subscription, setSubscription] = useState("Monthly");
  const [charity, setCharity] = useState("Save Children");

  useEffect(() => {
    axios
      .get("https://golf-app-backend-p6zb.onrender.com/api/scores")
      .then((response) => {
        const backendScores = response.data.map((item) => item.score);
        setScores(backendScores);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const handleAddScore = () => {
    if (!score) {
      alert("Please enter a score");
      return;
    }

    let updatedScores = [...scores];

    if (updatedScores.length >= 5) {
      updatedScores.shift();
    }

    updatedScores.push(score);
    setScores(updatedScores);
    setScore("");
  };

  return (
    <div className="container">
      <h2>User Dashboard</h2>

      <div>
        <h3>Subscription Plan</h3>
        <select
          value={subscription}
          onChange={(e) => setSubscription(e.target.value)}
        >
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </div>

      <br />

      <div>
        <h3>Select Charity</h3>
        <select value={charity} onChange={(e) => setCharity(e.target.value)}>
          <option>Save Children</option>
          <option>Food Donation</option>
          <option>Animal Rescue</option>
        </select>
      </div>

      <br />

      <div>
        <h3>Add Golf Score</h3>
        <input
          type="number"
          placeholder="Enter score"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />

        <br />
        <br />

        <button onClick={handleAddScore}>Add Score</button>
      </div>

      <br />

      <div>
        <h3>Last 5 Scores</h3>

        {scores.length === 0 ? (
          <p>No scores added yet</p>
        ) : (
          <ul>
            {scores.map((item, index) => (
              <li key={index}>Score: {item}</li>
            ))}
          </ul>
        )}
      </div>

      <br />

      <div>
        <h3>Selected Details</h3>
        <p>Subscription: {subscription}</p>
        <p>Charity: {charity}</p>
      </div>
    </div>
  );
}

export default Dashboard;