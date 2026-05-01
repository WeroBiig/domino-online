import { useMemo, useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import GamesPage from './pages/GamesPage';
import Rules from './components/Rules';
import Settings from './components/Settings';
import Feedback from './components/Feedback';
import Profile from './components/Profile';
import Rating from './components/Rating';
import Support from './components/Support';
import AdminPanel from './components/AdminPanel';
import { useLanguage } from './hooks/useLanguage';

const PANEL_MAP = {
  games: GamesPage,
  rules: Rules,
  settings: Settings,
  feedback: Feedback,
  profile: Profile,
  rating: Rating,
  support: Support,
  admin: AdminPanel
};

export default function App() {
  const [activeSection, setActiveSection] = useState('games');
  const { lang, changeLanguage, t } = useLanguage();

  const ActivePanel = useMemo(() => PANEL_MAP[activeSection] || GamesPage, [activeSection]);

  return (
    <>
      <div className="page-bg"></div>
      <div className="site-wrap">
        <Header lang={lang} onLangChange={changeLanguage} t={t} />
        <main className="layout">
          <Sidebar activeSection={activeSection} onChangeSection={setActiveSection} t={t} />
          <section className="content">
            <ActivePanel t={t} />
          </section>
        </main>
      </div>
    </>
  );
}
