import React from 'react';
import ReactDOM from 'react-dom/client';
import './Styles/tokens.css';
import './Styles/ui.css';
import './Styles/avatar.css';
import './Styles/chat.css';
import './Styles/social.css';
import './Styles/pages.css';
import './Styles/race.css';
import './Styles/test.css';
import './Styles/features.css';
import App from './App';
import { TestModeContextProvider } from './Context/TestModeContext';
import { ThemeContextProvider } from './Context/ThemeContext';
import { AuthContextProvider } from './Context/AuthContext';
import { SettingsProvider } from './Context/SettingsContext';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-400-italic.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-600.css';
import '@fontsource/fira-code/latin-400.css';
import '@fontsource/fira-code/latin-600.css';
import '@fontsource/roboto-mono/latin-400.css';
import '@fontsource/roboto-mono/latin-600.css';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
    <ThemeContextProvider>
    <AuthContextProvider>
    <SettingsProvider>
    <TestModeContextProvider>
      <BrowserRouter>
    <App />
    </BrowserRouter>
    </TestModeContextProvider>
    </SettingsProvider>
    </AuthContextProvider>
    </ThemeContextProvider>
);
