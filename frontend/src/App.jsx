import React from 'react'
import { Route, Routes, Navigate } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignUp from './pages/SignUp.jsx'
import OnboardingPage from './pages/OnboardingPage.jsx'
import NotificationsPage from './pages/NotificationsPage.jsx'
import CallPage from './pages/CallPage.jsx'
import ChatPage from './pages/ChatPage.jsx'
import Layout from './components/Layout.jsx'

import { Toaster } from 'react-hot-toast'
import PageLoader from './components/PageLoader.jsx'
import useAuthUser from './hooks/useAuthUser.js'
import { useThemeStore } from './store/useThemeStore.js'

const App = () => {
  //axios
  //react query tanstack
  //storyset.com for illustrations/ pictures

  const {isLoading, authUser} = useAuthUser();
  const {theme} = useThemeStore()

  if(isLoading) return <PageLoader/>;

  const isAuthenticated = Boolean(authUser);
  const isOnBoarded  = authUser?.isOnBoarded;

  return (
    <div className="h-screen" data-theme={theme}>
      {/* <button onClick={() => toast.success('Toast created!')}>Create a toast</button> */}
      <Routes>
        <Route path="/" element={isAuthenticated && isOnBoarded ? <Layout showSidebar={true}><HomePage /></Layout> : <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />} />
        <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to={!isOnBoarded ? "/onboarding" : "/"} />} />
        <Route path="/signup" element={!isAuthenticated ? <SignUp /> : <Navigate to={!isOnBoarded ? "/onboarding" : "/"} />} />
        <Route path="/onboarding" element={isAuthenticated ? (!isOnBoarded ? <OnboardingPage /> : <Navigate to="/" />) : <Navigate to="/login" />} />
        <Route path="/notifications" element={isAuthenticated && isOnBoarded ? (<Layout showSidebar={true}><NotificationsPage /></Layout>) : <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />} />
        <Route path="/call/:id" element={isAuthenticated && isOnBoarded ? <CallPage /> : <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />} />
        <Route path="/chat/:id" element={isAuthenticated && isOnBoarded ? (<Layout showSidebar={false}><ChatPage /></Layout>) : <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />} />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App