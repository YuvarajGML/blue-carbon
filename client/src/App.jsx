import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
// import Registry from "./pages/Registry";
// import MRV from "./pages/MRV";
// import Ledger from "./pages/Ledger";
// import Community from "./pages/Community";


function App() {
  return (
    <BrowserRouter>
    <Navbar />
    <div style={{ color: "red", fontSize: "30px" }}>
  ROUTER APP LOADED
</div>

       
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/registry" element={<Registry />} />
        <Route path="/mrv" element={<MRV />} />
        <Route path="/ledger" element={<Ledger />} />
        <Route path="/community" element={<Community />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
