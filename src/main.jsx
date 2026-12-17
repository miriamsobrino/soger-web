import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
// Espera a que carguen las dos fuentes
const fontsReady = Promise.all([
  document.fonts.load('1em "Beachday"'),
  document.fonts.load('1em "Coolvetica"'),
]);

// Si tardan más de 3 segundos o fallan, se muestra la web igualmente
const timeout = new Promise((resolve) => setTimeout(resolve, 3000));

Promise.race([fontsReady, timeout])
  .catch(() => {})
  .then(() => {
    ReactDOM.createRoot(document.getElementById("root")).render(
      <React.StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </React.StrictMode>,
    );
  });
