import { BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Newsletter from "./features/newsletter/Newsletter";

function App() {
  return (
    <BrowserRouter>
      <h1>BB Fantasy</h1>
      <ol>
        <li><Link to="/newsletter">Newsletter</Link></li>
        <li>BB Poll</li>
        <li>Final Standing Projections</li>
        <li>Trade Tool</li>
        <li>Start/Sit Tool</li>
      </ol>

      <Routes>
        <Route path="/newsletter" element={<Newsletter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
