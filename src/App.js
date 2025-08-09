// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";
import "./App.css";

function App() {
  const [showTools, setShowTools] = useState(false);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">BUDGET BOUNTEY</div>
        <div className="nav">
          <button
            className="tools-btn"
            onClick={() => setShowTools(!showTools)}
          >
            Tools ▾
          </button>
          {showTools && (
            <div className="dropdown">
              <ul>
                <li>Financial Tracking</li>
                <li>Free Credit Score</li>
                <li>Security</li>
              </ul>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="hero">
        <h1 className="hero-title">Rewards!</h1>
        <p className="hero-subtext">
          Reviewing transactions, monitoring your spending and tracking your net
          worth have a new identity under Budget Bountey.
        </p>
        <button className="hero-btn">Check it out</button>
      </main>
    </div>
  );
}

export default App;
