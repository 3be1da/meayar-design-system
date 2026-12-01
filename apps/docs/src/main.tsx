import { createRoot } from 'react-dom/client';
import '@meayar/tokens/tokens.css';
import '@meayar/tokens/text-styles.css';
import './site/site.css';
import { App } from './site/App';

createRoot(document.getElementById('root')!).render(<App />);
