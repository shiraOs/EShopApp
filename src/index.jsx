import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { BrowserRouter } from "react-router-dom";
import { WatchListContextProvider } from "./context/watchListContext";

createRoot(document.getElementById('root')).render(
  <WatchListContextProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </WatchListContextProvider>
);
