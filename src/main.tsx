import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { StatusBar, Style } from '@capacitor/status-bar';
// import { NavigationBar } from '@hugotomazi/capacitor-navigation-bar'
import { SafeArea } from '@capacitor-community/safe-area';
import { Capacitor } from '@capacitor/core';

SafeArea.enable({
  config: {
    customColorsForSystemBars: false,
    statusBarColor: '#00000000', // transparent
    statusBarContent: 'light',
    navigationBarColor: '#00000000', // transparent
    navigationBarContent: 'light',
  },
});

if (Capacitor.getPlatform() !== 'web') {
  StatusBar.setOverlaysWebView({ overlay: true }); // let web content go under status bar
  StatusBar.setStyle({ style: Style.Light }); // or Dark
}

// NavigationBar.setColor({ color: '#000000', darkButtons: true })
// NavigationBar.show()

SafeArea.enable({
  config: {
    customColorsForSystemBars: true,
    statusBarColor: '#00000000', // transparent
    statusBarContent: 'light',
    navigationBarColor: '#00000000', // transparent
    navigationBarContent: 'light',
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
