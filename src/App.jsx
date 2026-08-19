import React from 'react';
import { I18nProvider } from './i18n';
import { AppProvider } from './AppContext';
import EmergencyPanel from './components/EmergencyPanel';

export default function App() {
  return (
    <I18nProvider>
      <AppProvider>
        <div className="app">
          <EmergencyPanel />
        </div>
      </AppProvider>
    </I18nProvider>
  );
}
