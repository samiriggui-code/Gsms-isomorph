import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AuthBoard } from './Auth';
import { GraphShell } from './GraphShell';
import { useMacroSelect } from './macro/memory';

function Session() {
  const session = useMacroSelect((state) => state.sessionUserId);
  const location = useLocation();
  if (!session && location.pathname !== '/auth') return <Navigate to="/auth" replace />;
  if (session && location.pathname === '/auth') return <Navigate to="/graph/home" replace />;
  return <Outlet />;
}

export function App() {
  return (
    <Routes>
      <Route element={<Session />}>
        <Route path="/auth" element={<AuthBoard />} />
        <Route path="/graph" element={<Navigate to="/graph/home" replace />} />
        <Route path="/graph/:pageId/:entityId?" element={<GraphShell />} />
        <Route path="*" element={<HomeRedirect />} />
      </Route>
    </Routes>
  );
}

function HomeRedirect() {
  const session = useMacroSelect((state) => state.sessionUserId);
  return <Navigate to={session ? '/graph/home' : '/auth'} replace />;
}
