import { LibraryProvider } from './context/LibraryContext';
import AppRouter from './routes/AppRouter';

function App() {
  return (
    <LibraryProvider>
      <AppRouter />
    </LibraryProvider>
  );
}

export default App;