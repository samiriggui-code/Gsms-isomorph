import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ReactFlowProvider } from '@xyflow/react';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import '@xyflow/react/dist/style.css';
import './index.css';

const root = document.getElementById('root');
if (!root) throw new Error('Isomorph: #root missing');

createRoot(root).render(
  <StrictMode>
    <ReactFlowProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ReactFlowProvider>
  </StrictMode>,
);
