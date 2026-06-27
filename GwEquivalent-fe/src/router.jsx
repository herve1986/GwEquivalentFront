import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Hero from "./modules/home/components/Hero";
import ArmyPage from "./modules/armies/components/ArmiesPage";
import MiniaturePage from "./modules/miniatures/components/miniature";
import LoginPage from "./modules/auth/components/login";
import StlPage from "./modules/stls/components/stl";
import ArmiesPage from "./modules/armies/components/ArmiesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Hero />,
      },
      {
        path: "universes/:universeId/armies",
        element: <ArmiesPage />,
      },
      {
        path: "hero",
        element: <Hero type="hero" />,
      },
      {
        path: "army/:armyId",
        element: <ArmyPage />,
      },
      {
        path: "miniature/:miniatureId",
        element: <MiniaturePage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "stl/:stlId",
        element: <StlPage />,
      }
    ],
  },
]);