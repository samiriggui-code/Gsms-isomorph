import { useEffect } from 'react';
import { Dashboard } from './Dashboard';
import { stages, useBoard, type Stage } from './store';

function readStage(): Stage {
  const raw = new URLSearchParams(window.location.search).get('stage');
  if (raw && (stages as readonly string[]).includes(raw)) return raw as Stage;
  return 'call';
}

if (useBoard.getState().stage !== readStage()) {
  useBoard.setState({ stage: readStage() });
}

export function App() {
  useEffect(() => {
    return useBoard.subscribe((state, prev) => {
      if (state.stage === prev.stage) return;
      const url = new URL(window.location.href);
      url.searchParams.set('stage', state.stage);
      history.replaceState(null, '', url);
    });
  }, []);

  return <Dashboard />;
}
