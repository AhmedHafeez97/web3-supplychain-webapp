import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { VerifyPage } from "../pages/VerifyPage";
import { SimulatorPage } from "../pages/SimulatorPage";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <VerifyPage /> },
      { path: "simulator", element: <SimulatorPage /> },
    ],
  },
]);
