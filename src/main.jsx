import { createRoot } from 'react-dom/client'
import Layout from './Layout.jsx'
// import {createBrowserRouter, RouterProvider} from "react-router-dom";
// Замена строки выше:
import {BrowserRouter} from "react-router-dom";
// const router = createBrowserRouter([
//   {
//     path: "/generate",
//     element: <QrCodeGenerator />,
//   },
//   {
//     path: "/scan",
//     element: <QrCodeScanner />,
//   },
//   {
//     path: "/",
//     element: <Navigation />,
//   }
// ]);

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Layout />
  </BrowserRouter>
)
