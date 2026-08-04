import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Newsletter from "./features/newsletter/Newsletter";
import Poll from "./features/poll/Poll";
import Projections from "./features/projections/Projections";
import StartSitTool from "./features/startSitTool/StartSitTool";

function App() {
  return (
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
        <li>Trade Tool</li>
        <li>
          <Link to="/start-sit-tool">Start/Sit Tool</Link></li>
      </ol>

      <Routes>
        <Route path="/newsletter" element={<Newsletter />} />
        <Route path="/poll" element={<Poll />} />
        <Route path="/projections" element={<Projections />} />
        <Route path="/start-sit-tool" element={<StartSitTool />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
