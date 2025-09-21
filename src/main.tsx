import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import Audio from "./Audio.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/audio" element={<Audio />}></Route>
    </Routes>
  </BrowserRouter>
);
