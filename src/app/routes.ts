import { createBrowserRouter } from "react-router";
import Root from "./pages/Root";
import Home from "./pages/Home";
import Explorer from "./pages/Explorer";
import Podcasts from "./pages/Podcasts";
import Enquetes from "./pages/Enquetes";
import Participation from "./pages/Participation";
import Profile from "./pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "explorer", Component: Explorer },
      { path: "podcasts", Component: Podcasts },
      { path: "enquetes", Component: Enquetes },
      { path: "participation", Component: Participation },
      { path: "profil", Component: Profile },
    ],
  },
]);
