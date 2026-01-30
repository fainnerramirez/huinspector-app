import { ConfigProvider } from 'antd';
import './App.css';
import MaintenancePage from './pages/maintenance';
//@ts-ignore
import '@fontsource-variable/outfit';
import { ThemeProvider } from 'next-themes';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';

function App() {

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
              element={<MaintenancePage />}
            />
            {/* <Route
              path='/home'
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
              } /> */}
          </Routes>
        </ConfigProvider>
      </BrowserRouter>
      <Toaster />
    </ThemeProvider>
  )
}

export default App