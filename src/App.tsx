import { ConfigProvider } from 'antd';
import './App.css';
import HomeApp from './pages/home-app';
//@ts-ignore
import '@fontsource-variable/outfit';
import { ThemeProvider } from 'next-themes';
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SplashScreen } from './components/animations/splash-screen';
import { Toaster } from './components/ui/sonner';
import { Layout } from './layout/layout';
import LayoutSidebar from './layout/layout-sidebar';
import HUInspectorPage from './pages/chat-page';

function App() {

  const [showSplash, setShowSplash] = useState(true);
  const [startAnimations, setStartAnimations] = useState(false);

  const handleSplashComplete = () => {
    setShowSplash(false);
    // Pequeño delay para que el splash termine completamente
    setTimeout(() => {
      setStartAnimations(true);
    }, 50);
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <BrowserRouter>
        <ConfigProvider
          theme={{
            token: {
              fontFamily: '"Outfit Variable", sans-serif'
            }
          }}
        >
          <Routes>
            <Route
              path='/'
              element={
                <>
                  {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
                  {!showSplash && (
                    <Layout>
                      <HomeApp startAnimations={startAnimations} />
                    </Layout>
                  )}
                </>
              }
            />
            <Route
              path='/app'
              element={
                <LayoutSidebar>
                  <HUInspectorPage />
                </LayoutSidebar>
              } />
          </Routes>
        </ConfigProvider>
      </BrowserRouter>
      <Toaster />
    </ThemeProvider>
  )
}

export default App