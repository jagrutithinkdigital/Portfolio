import { useCallback, useState } from 'react';
import Header from './component/header';
import Footer from './component/footer';
import Home from './pages/home';

export default function App() {
  const [scrollState, setScrollState] = useState({
    progress: 0,
    activeSection: 'hero',
  });

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <>
      <Header
        activeSection={scrollState.activeSection}
        scrollProgress={scrollState.progress}
        onNavigate={handleNavigate}
      />
      <Home
        onScrollStateChange={setScrollState}
        onNavigate={handleNavigate}
      />
      <Footer
        activeSection={scrollState.activeSection}
        onNavigate={handleNavigate}
      />
    </>
  );
}
