import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";

import CharactersPage from "./pages/CharactersPage";
import CharacterEpisodesPage from "./pages/CharacterEpisodesPage";

import EpisodesPage from "./pages/EpisodesPage";
import EpisodeCharactersPage from "./pages/EpisodeCharactersPage";

import LocationsPage from "./pages/LocationsPage";
import LocationCharactersPage from "./pages/LocationCharactersPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* ===== Home ===== */}
        <Route path="/" element={<CharactersPage />} />

        {/* ===== Characters ===== */}
        <Route
          path="/character/:id/episodes"
          element={<CharacterEpisodesPage />}
        />

        {/* ===== Episodes ===== */}
        <Route path="/episodes" element={<EpisodesPage />} />
        <Route
          path="/episode/:id/characters"
          element={<EpisodeCharactersPage />}
        />

        {/* ===== Locations ===== */}
        <Route path="/locations" element={<LocationsPage />} />
        <Route
          path="/location/:id/characters"
          element={<LocationCharactersPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
