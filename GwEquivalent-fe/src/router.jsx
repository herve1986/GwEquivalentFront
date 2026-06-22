import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Hero from "./modules/home/components/Hero";
import UniversePage from "./modules/universe/components/UniversePage";
import ArmyPage from "./modules/army/components/army";
import LoginPage from "./modules/auth/components/login";
import MiniaturesPage from "./modules/miniature/components/miniature";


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
        path: "hero",
        element: <Hero type="hero" />,
      },
      {
        path: "universes/:universeId",
        element: <UniversePage />,
      },
      {
        path: "army/:armyId",
        element: <ArmyPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "miniatures/:miniatureId",
        element: <MiniaturesPage />,
      }
    ],
  },
]);