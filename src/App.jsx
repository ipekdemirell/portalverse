import FloatingPlanets from "./components/FloatingPlanets";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PortalLink from "./components/PortalLink";
import { PortalProvider } from "./components/PortalProvider";

import Home from "./pages/Home";
import Characters from "./pages/Characters";
import CharacterDetail from "./pages/CharacterDetail";
import Episodes from "./pages/Episodes";
import EpisodeDetail from "./pages/EpisodeDetail";
import Locations from "./pages/Locations";
import LocationDetail from "./pages/LocationDetail";

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-transparent px-6 text-center text-white">
      <h1 className="text-8xl font-black text-lime-400">
        404
      </h1>

      <h2 className="mt-5 text-3xl font-bold">
        DIMENSION NOT FOUND
      </h2>

      <p className="mt-4 text-slate-400">
        Looks like you've entered the wrong dimension.
      </p>

      <PortalLink
        to="/"
        className="mt-8 rounded-xl bg-lime-400 px-8 py-4 font-bold text-black transition hover:bg-lime-300"
      >
        RETURN TO EARTH C-137
      </PortalLink>
    </main>
  );
}

function App() {
  return (
  <BrowserRouter>
    <PortalProvider>
      <div className="relative isolate flex min-h-screen flex-col bg-[#071411]">

        


        
        {/* Shared background is mounted once, so it stays consistent across routes. */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true"><FloatingPlanets count={14} /></div>
        <div className="relative z-20">
          <Navbar />
        </div>

        
        <div className="relative z-10 flex-1">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/characters" element={<Characters />} />

            <Route
              path="/characters/:id"
              element={<CharacterDetail />}
            />

            <Route path="/episodes" element={<Episodes />} />

            <Route
              path="/episodes/:id"
              element={<EpisodeDetail />}
            />

            <Route path="/locations" element={<Locations />} />

            <Route
              path="/locations/:id"
              element={<LocationDetail />}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        
        <div className="relative z-10">
          <Footer />
        </div>

      </div>
    </PortalProvider>
  </BrowserRouter>
);
}

export default App;
