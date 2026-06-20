import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Hero from "./modules/home/components/Hero";
import UniversePage from "./modules/universe/components/UniversePage";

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
    ],
  },
]);