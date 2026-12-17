import { createBrowserRouter, Navigate, redirect } from "react-router";
import App from "./App";
import Home from "./pages/Home";
import CaseStudyPage from "./pages/CaseStudyPage";
import { loadCaseStudy } from "./lib/case-studies";

// Deep links reach the app because CloudFront serves index.html for any
// missing S3 key (see infra/main.tf), so routing happens entirely client-side.
export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/projects/:slug",
        element: <CaseStudyPage />,
        // Load the case study module before rendering, so #hash links land
        // on sections that already exist.
        loader: async ({ params }) => (await loadCaseStudy(params.slug ?? "")) ?? redirect("/"),
        hydrateFallbackElement: <div className="route-loading" />,
      },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
