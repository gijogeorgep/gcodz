import { useEffect, useState, useCallback } from 'react';
import Page from './Page.jsx';
import Modal from './Modal.jsx';
import { initMotion } from './motion.js';

export default function App() {
  const [project, setProject] = useState(null);
  const open = useCallback((i, rect) => setProject({ i, rect }), []);
  const close = useCallback(() => setProject(null), []);
  useEffect(() => initMotion(), []);
  return (<><Page onOpen={open} /><Modal data={project} onClose={close} /></>);
}
