import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { SmoothScroll } from "@/components/SmoothScroll";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";

const App = () => (
  <MotionConfig reducedMotion="user">
    <SmoothScroll />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </MotionConfig>
);

export default App;
