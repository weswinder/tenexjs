import { AppProviders } from './providers';
import { AppRouter } from './router';

export function App() {
  return (
    <AppProviders>
      <div className="app-content">
        <AppRouter />
      </div>
    </AppProviders>
  );
}

export { AppProviders } from './providers';
export { AppRouter } from './router';