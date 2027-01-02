
import { Route, Routes } from 'react-router';
import { AppShell, RoleRoute } from './components/RouteGuards';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Marketplace from './pages/Marketplace';
import PropertyDetail from './pages/PropertyDetail';
import InvestorDashboard from './pages/InvestorDashboard';
import BrokerDashboard from './pages/BrokerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
import Forbidden from './pages/Forbidden';

function RoutedPage({ children, footer = false, fluid = false }) {
  return (
    <AppShell fluid={fluid}>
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
        element={<RoutedPage footer fluid><Home /></RoutedPage>}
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
      <Route
        path="/broker/dashboard"
        element={
          <RoleRoute roles={['BROKER']}>
            <RoutedPage footer><BrokerDashboard /></RoutedPage>
          </RoleRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <RoleRoute roles={['ADMIN']}>
            <RoutedPage footer><AdminDashboard /></RoutedPage>
          </RoleRoute>
        }
      />
      <Route
        path="/403"
        element={<RoutedPage footer><Forbidden /></RoutedPage>}
      />
      <Route
        path="/404"
        element={<RoutedPage footer><NotFound /></RoutedPage>}
      />
      <Route path="*" element={<RoutedPage footer><NotFound /></RoutedPage>} />
    </Routes>
  );
}
