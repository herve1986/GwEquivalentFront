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
        path: "40k",
        element: <UniversePage type="40k" />,
      },
      {
        path: "aos",
        element: <UniversePage type="aos" />,
      },
      {
        path: "horus-heresy",
        element: <UniversePage type="horus-heresy" />,
      },
    ],
  },
]);