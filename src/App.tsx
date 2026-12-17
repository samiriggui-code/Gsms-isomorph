import { Board } from './Board';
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
  function onStage(next: Stage) {
    useBoard.getState().setStage(next);
    const url = new URL(window.location.href);
    url.searchParams.set('stage', next);
    history.replaceState(null, '', url);
  }

  return <Board onStage={onStage} />;
}
