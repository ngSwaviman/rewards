import { Route, Routes } from 'react-router-dom';
import PublicLayout from './components/PublicLayout.jsx';
import Home from './pages/Home.jsx';
import SubmitOrder from './pages/SubmitOrder.jsx';
import SubmissionSuccess from './pages/SubmissionSuccess.jsx';
import RewardReveal from './pages/RewardReveal.jsx';
import RewardResult from './pages/RewardResult.jsx';
import ClaimReward from './pages/ClaimReward.jsx';
import Terms from './pages/Terms.jsx';
import Privacy from './pages/Privacy.jsx';
import NotFound from './pages/NotFound.jsx';
import Admin from './pages/Admin.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/submit" element={<SubmitOrder />} />
        <Route path="/submission-success/:id?" element={<SubmissionSuccess />} />
        <Route path="/reward/:id" element={<RewardReveal />} />
        <Route path="/result/:id" element={<RewardResult />} />
        <Route path="/claim/:id" element={<ClaimReward />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
