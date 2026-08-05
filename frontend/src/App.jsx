import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Newsletter from "./features/newsletter/Newsletter";
import Poll from "./features/poll/Poll";
import Projections from "./features/projections/Projections";
import StartSitTool from "./features/startSitTool/StartSitTool";
import TradeTool from "./features/tradeTool/TradeTool";
import { AuthProvider } from "./auth/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <h1>BB Fantasy</h1>
        <ol>
          <li>
            <Link to="/newsletter">Newsletter</Link>
          </li>
          <li>
            <Link to="/poll">BB Poll</Link>
          </li>
          <li>
            <Link to="/projections">Final Standing Projections</Link>
          </li>
          <li>
            <Link to="/trade-tool">Trade Tool</Link>
          </li>
          <li>
            <Link to="/start-sit-tool">Start/Sit Tool</Link>
          </li>
        </ol>

        <Routes>
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/poll" element={<Poll />} />
          <Route path="/projections" element={<Projections />} />
          <Route path="/start-sit-tool" element={<StartSitTool />} />
          <Route path="/trade-tool" element={<TradeTool />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
