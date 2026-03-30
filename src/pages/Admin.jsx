import { useState } from "react";

function Admin() {
  const [drawNumbers, setDrawNumbers] = useState([]);

  const runDraw = () => {
    const numbers = [];

    while (numbers.length < 5) {
      const randomNumber = Math.floor(Math.random() * 50) + 1;

      if (!numbers.includes(randomNumber)) {
        numbers.push(randomNumber);
      }
    }

    setDrawNumbers(numbers);
  };

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      <p>Click below to generate 5 random draw numbers.</p>

      <button onClick={runDraw}>Run Draw</button>

      <br />
      <br />

      {drawNumbers.length > 0 && (
        <div>
          <h3>Winning Draw Numbers</h3>
          <ul>
            {drawNumbers.map((number, index) => (
              <li key={index}>{number}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Admin;