import { useState } from "react";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./Component/Nav";
import RoutesPage from "./Component/Routes";
import States from "./Component/States";
import Candidates from "./Component/Candidates";
import ResultsByYear from "./Component/ResultsByYear";
import EvResult from "./Component/EvResult";
import USResultMap from "./Component/USResultMap";
import Login from "./Component/Login";
import Admin from "./Component/Admin";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <div className="App">
        <Nav />
        <Routes>
          <Route path="/" element={<RoutesPage />} />
          <Route path="/States" element={<States />} />
          <Route path="/Candidates" element={<Candidates />} />
          <Route path="/ResultsByYear" element={<ResultsByYear />} />
          <Route path="/EvResult" element={<EvResult />} />
          <Route
            path="/USResultMap"
            element={<USResultMap resultsData={[]} />}
          />
          <Route path="/Login" element={<Login />} />
          <Route path="/Admin" element={<Admin />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
