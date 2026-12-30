import "./styles.css";
import { createRoot } from "react-dom/client";
import App from "./App";

// i show the staff screen inside the page's root element
createRoot(document.getElementById("root")).render(<App />);