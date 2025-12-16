import React, { createContext, useState, useMemo, useContext } from 'react';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';

const ColorModeContext = createContext({ toggleColorMode: () => {} });

export const useColorMode = () => useContext(ColorModeContext);

export const ThemeContextProvider = ({ children }) => {
  // Inicializamos el modo en 'dark' por defecto o puedes usar localStorage
  const [mode, setMode] = useState('dark'); 

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
      mode, // Exportamos el modo actual para que otros componentes lo usen (ej: Navbar)
    }),
    [mode],
  );

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: '#90caf9' }, // Azul suave
          secondary: { main: '#f48fb1' }, // Rosa suave
        },
      }),
    [mode],
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline /> {/* Resetea CSS y aplica el tema (fondo oscuro/claro) */}
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};