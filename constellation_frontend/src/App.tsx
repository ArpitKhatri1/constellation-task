import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import MissionControl from "./components/MissionControl/MissionControl";
import Observatory from "./components/Observatory/Observatory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<MissionControl />} />
          <Route path="/observatory" element={<Observatory />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
