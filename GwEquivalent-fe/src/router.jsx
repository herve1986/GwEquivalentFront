import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Hero from "./modules/home/components/Hero";
import ArmiesPage from "./modules/armies/components/ArmiesPage";
import MiniaturePage from "./modules/miniatures/components/miniature";
import LoginPage from "./modules/auth/components/login";
import StlPage from "./modules/stls/components/stl";
import AdminPage from "./modules/admin/components/admin";
import ProfilPage from "./modules/profil/components/profil";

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
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "miniatures/:miniatureId/stls",
        element: <StlPage />,
      },
      {
        path: "admin",
        element: <AdminPage/>,
      },
      {
        path: "profil",
        element: <ProfilPage/>
      }
    ],
  },
]);
