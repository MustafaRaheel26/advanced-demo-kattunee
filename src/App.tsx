import { AppProvider, useAppContext } from './context/AppContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Dashboard } from './pages/Dashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Orders } from './pages/Orders';
import { Warehouse } from './pages/Warehouse';
import { Parcels } from './pages/Parcels';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { Wallet } from './pages/Wallet';
import { Categories } from './pages/Categories';
import { About } from './pages/About';
import { WalletBalance } from './pages/dashboard/WalletBalance';
import { CreditPoints } from './pages/dashboard/CreditPoints';
import { CouponsPage } from './pages/dashboard/CouponsPage';
import { ProfileSettings } from './pages/dashboard/ProfileSettings';
import { PasswordSettings } from './pages/dashboard/PasswordSettings';
import { AddressBook } from './pages/dashboard/AddressBook';
import { Privilege } from './pages/dashboard/Privilege';
import { ContactMail } from './pages/dashboard/ContactMail';
import { Notice } from './pages/dashboard/Notice';
import { Affiliate } from './pages/dashboard/Affiliate';
import { Favorites } from './pages/Favorites';
import { History } from './pages/History';
import { Packages } from './pages/Packages';

function AppContent() {
  const { currentPage, user, setCurrentPage } = useAppContext();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'shop':
        return <Shop />;
      case 'categories':
        return <Categories />;
      case 'about':
        return <About />;
      case 'product-detail':
        return <ProductDetail />;
      case 'cart':
        return <Cart />;
      case 'login':
        return <Login />;
      case 'dashboard':
        return <Dashboard />;
      case 'admin-dashboard':
      case 'admin-users':
      case 'admin-orders':
      case 'admin-warehouse':
      case 'admin-parcels':
      case 'admin-analytics':
      case 'admin-settings':
        return <AdminDashboard />;
      case 'orders':
        return <Orders />;
      case 'warehouse':
        return <Warehouse />;
      case 'parcels':
        return <Parcels />;
      case 'wallet':
        return <WalletBalance />;
      case 'credits':
        return <CreditPoints />;
      case 'coupons':
        return <CouponsPage />;
      case 'profile':
        return <ProfileSettings />;
      case 'password':
        return <PasswordSettings />;
      case 'address-book':
        return <AddressBook />;
      case 'privilege':
        return <Privilege />;
      case 'contact-mail':
        return <ContactMail />;
      case 'notice':
        return <Notice />;
      case 'affiliate':
        return <Affiliate />;
      case 'favorites':
        return <Favorites />;
      case 'history':
        return <History />;
      case 'packages-pending':
        return <Packages initialTab="Pending" />;
      case 'packages-shipped':
        return <Packages initialTab="Shipped" />;
      case 'packages-delivered':
        return <Packages initialTab="Delivered" />;
      default:
        return <Home />;
    }
  };


  const isDashboardPage = [
    'dashboard', 'orders', 'warehouse', 'parcels', 'profile', 'wallet', 
    'favorites', 'history', 'privilege', 'contact-mail', 'notice', 
    'affiliate', 'packages-pending', 'packages-shipped', 'packages-delivered',
    'credits', 'coupons', 'password', 'address-book'
  ].includes(currentPage);
  const isAdminPage = ['admin-dashboard', 'admin-users', 'admin-orders', 'admin-warehouse', 'admin-parcels', 'admin-settings'].includes(currentPage);

  const layoutType = isAdminPage ? 'admin' : isDashboardPage ? 'dashboard' : 'public';

  // Redirect to login if trying to access dashboard/admin without user
  if ((isDashboardPage || isAdminPage) && !user) {
    setCurrentPage('login');
    return null;
  }

  // Redirect to dashboard if trying to access admin without admin role
  if (isAdminPage && user?.role !== 'admin') {
    setCurrentPage('dashboard');
    return null;
  }

  return (
    <Layout type={layoutType}>
      {renderPage()}
    </Layout>
  );
}


export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

