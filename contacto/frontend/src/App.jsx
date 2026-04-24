import { Routes, Route, Navigate } from 'react-router-dom';
import SplashScreen   from './pages/SplashScreen.jsx';
import Login          from './pages/Login.jsx';
import Signup         from './pages/Signup.jsx';
import Dashboard      from './pages/Dashboard.jsx';
import ContactDetail  from './pages/ContactDetail.jsx';
import Favorites      from './pages/Favorites.jsx';
import Groups         from './pages/Groups.jsx';
import About          from './pages/About.jsx';
import Blog           from './pages/Blog.jsx';
import BlogPost       from './pages/BlogPost.jsx';
import Settings       from './pages/Settings.jsx';
import Profile        from './pages/Profile.jsx';
import Terms          from './pages/Terms.jsx';
import Privacy        from './pages/Privacy.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  return (
    <Routes>
      <Route path="/"           element={<SplashScreen />} />
      <Route path="/login"      element={<Login />} />
      <Route path="/signup"     element={<Signup />} />
      <Route path="/about"      element={<About />} />
      <Route path="/blog"       element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/terms"      element={<Terms />} />
      <Route path="/privacy"    element={<Privacy />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard"    element={<Dashboard />} />
        <Route path="/contacts/:id" element={<ContactDetail />} />
        <Route path="/favorites"    element={<Favorites />} />
        <Route path="/groups"       element={<Groups />} />
        <Route path="/profile"      element={<Profile />} />
        <Route path="/settings"     element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;