import { useEffect, useState, useCallback } from 'react';
import Page from './Page.jsx';
import Modal from './Modal.jsx';
import SolutionPage from './SolutionPage.jsx';
import { SOLUTION_BY_SLUG } from './solutionsData.js';
import { initMotion } from './motion.js';

function getSolutionSlug(pathname) {
  const clean = pathname.replace(/\/+$/, '');
  if (clean.startsWith('/solutions/')) {
    const slug = clean.slice('/solutions/'.length);
    if (SOLUTION_BY_SLUG[slug]) return slug;
  }
  return null;
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [project, setProject] = useState(null);

  const open = useCallback((i, rect) => setProject({ i, rect }), []);
  const close = useCallback(() => setProject(null), []);

  const navigate = useCallback((to) => {
    setProject(null);
    if (window.location.pathname !== to) {
      history.pushState(null, '', to);
    }
    setPathname(to);
  }, []);

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const solutionSlug = getSolutionSlug(pathname);

  useEffect(() => {
    if (solutionSlug) {
      document.body.classList.remove('hc');
      document.body.style.backgroundColor = '#05060a';
      return undefined;
    }
    return initMotion();
  }, [solutionSlug]);

  if (solutionSlug) {
    return <SolutionPage slug={solutionSlug} onNavigate={navigate} />;
  }

  return (
    <>
      <Page onOpen={open} onNavigate={navigate} />
      <Modal data={project} onClose={close} />
    </>
  );
}
