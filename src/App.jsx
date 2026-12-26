
import { Navigate, Route, Routes } from 'react-router';
import { AppShell, RoleRoute } from './components/RouteGuards';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Marketplace from './pages/Marketplace';
import PropertyDetail from './pages/PropertyDetail';
import InvestorDashboard from './pages/InvestorDashboard';

function RoutedPage({ children, footer = false }) {
  return (
    <AppShell>
      {children}
      {footer && <Footer />}
    </AppShell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<RoutedPage footer><Home /></RoutedPage>}
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/marketplace"
        element={<RoutedPage footer><Marketplace /></RoutedPage>}
      />
      <Route
        path="/properties/:id"
        element={<RoutedPage footer><PropertyDetail /></RoutedPage>}
      />
      <Route
        path="/investor/dashboard"
        element={
          <RoleRoute roles={['INVESTOR']}>
            <RoutedPage footer><InvestorDashboard /></RoutedPage>
          </RoleRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
