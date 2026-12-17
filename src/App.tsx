import { Outlet, ScrollRestoration } from "react-router";
import profileData from "../config/profile.json";
import type { Profile } from "./types/profile";
import { ProfileProvider } from "./context/profile-context";
import Footer from "./components/Footer";

const profile = profileData as Profile;

// Shell shared by every route: profile data, scroll handling and the footer.
export default function App() {
  return (
    <ProfileProvider value={profile}>
      {/* Restores scroll on back/forward and scrolls to #hash targets on navigation. */}
      <ScrollRestoration />
      <Outlet />
      <Footer />
    </ProfileProvider>
  );
}
