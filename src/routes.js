import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import LocalShocks from './pages/LocalShocks';
import Fire from './pages/Fire';
import Energy from './pages/Energy';
import Infra from './pages/Infra';
import CesiumHeat from './pages/CesiumHeat';
import UTTwin from './pages/UTTwin';
import AUSTWIN from './pages/AUSTWIN';
import Partners_TeXUSLab from './pages/Partners_TeXUSLab';
import Partners_UTCityCoLab from './pages/Partners_UTCityCoLab';
import NotFound from './pages/NotFound';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/local-shocks" element={<LocalShocks />} />
      <Route path="/fire" element={<Fire />} />
      <Route path="/energy" element={<Energy />} />
      <Route path="/infra" element={<Infra />} />
      <Route path="/heat" element={<CesiumHeat />} />
      <Route path="/uttwin" element={<UTTwin />} />
      <Route path="/austwin" element={<AUSTWIN />} />
      <Route path="/partners/texuslab" element={<Partners_TeXUSLab />} />
      <Route path="/partners/ut-city-colab" element={<Partners_UTCityCoLab />} />
      <Route path="/not-found" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/not-found" replace />} />
    </Routes>
  );
}
