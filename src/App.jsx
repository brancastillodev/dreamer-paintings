import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./Components/Navbar";
import AppRoutes from "./Components/AppRoutes";
import Hidden from "./Components/Hidden";
import "./styles/app.css";

function App() {
  const [hidden, setHidden] = useState(false);
  const location = useLocation();
  const isPaintings = location.pathname === "/paintings";

  function handleOpen() {
    setHidden(!hidden);
  }

  return (
    <div className={`all-all${isPaintings ? " all-all--paintings" : ""}`}>
      <Analytics />
      <Navbar isOpen={handleOpen} />
      {hidden && <Hidden click={handleOpen} />}
      <AppRoutes />
    </div>
  );
}

export default App;
