import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './styles/theme';
import Home from './pages/Home';

/**
 * Main App Component
 * Wraps the application with MUI ThemeProvider for consistent styling
 */
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Home />
    </ThemeProvider>
  );
}

export default App;
