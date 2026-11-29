import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ToastHost from './components/ToastHost.jsx';
import Dashboard from './pages/Dashboard.jsx';
import LiveLecture from './pages/LiveLecture.jsx';
import MeetingMode from './pages/MeetingMode.jsx';
import Materials from './pages/Materials.jsx';
import MyNotes from './pages/MyNotes.jsx';
import MindMaps from './pages/MindMaps.jsx';
import Assistant from './pages/Assistant.jsx';
import History from './pages/History.jsx';

export default function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/lecture" element={<LiveLecture />} />
          <Route path="/meeting" element={<MeetingMode />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/notes" element={<MyNotes />} />
          <Route path="/mindmaps" element={<MindMaps />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/history" element={<History />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </Layout>
      <ToastHost />
    </>
  );
}
