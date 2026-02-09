import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from "react-hot-toast";
import './utils/tailwind.css';
import ShadowNote from './shadow/index.js';
import { Auth } from './utils/auth.js';

const appRoot = ReactDOM.createRoot(document.getElementById("shadownote"));
appRoot.render(
    <Auth>
      <ShadowNote />
      <Toaster toastOptions={{
        duration: 5000,
        style: {
          backgroundColor: "rgb(21, 21, 21)",
          color: "white",
          fontSize: "14px",
          zIndex: 99999
        }
        }} position="top-right" />
    </Auth>
);
