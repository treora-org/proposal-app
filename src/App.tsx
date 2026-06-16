import { AnimatePresence } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import Proposal from "./pages/Proposal";
import Surprise from "./pages/Surprise";
import When from "./pages/When";
import Food from "./pages/Food";
import Done from "./pages/Done";

export default function App() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Proposal />} />
        <Route path="/surprise" element={<Surprise />} />
        <Route path="/when" element={<When />} />
        <Route path="/food" element={<Food />} />
        <Route path="/done" element={<Done />} />
        <Route path="*" element={<Proposal />} />
      </Routes>
    </AnimatePresence>
  );
}
