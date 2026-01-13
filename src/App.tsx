import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navbar } from './components/layout/Navbar';
import { StrudelSandbox } from './components/audio/StrudelSandbox';
import { Home } from './pages/Home';
import { Create } from './pages/Create';
import { Track } from './pages/Track';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { Challenge } from './pages/Challenge';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {/* Hidden Strudel sandbox for audio playback */}
        <StrudelSandbox />
        
        {/* Navigation */}
        <Navbar />
        
        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<Create />} />
          <Route path="/track/:id" element={<Track />} />
          <Route path="/profile/:handle" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/challenge" element={<Challenge />} />
          <Route path="/challenge/:id" element={<Challenge />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

// OAuth callback handler
function AuthCallback() {
  // Supabase handles the token exchange automatically
  // Just redirect to home
  window.location.href = '/';
  return null;
}

export default App;
