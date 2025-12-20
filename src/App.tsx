import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@core/context/AuthContext';
import { ThemeProvider } from '@core/context/ThemeContext';
import { AppRoutes } from '@core/routes';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
