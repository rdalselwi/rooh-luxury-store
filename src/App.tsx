import { MotionConfig } from 'framer-motion';
import { AccountModal } from './components/AccountModal';
import { AdminLayout } from './components/admin/AdminLayout';
import { BestSellersSection } from './components/BestSellersSection';
import { CartDrawer } from './components/CartDrawer';
import { HeroSlider } from './components/HeroSlider';
import { LuxuryFooter } from './components/LuxuryFooter';
import { Navbar } from './components/Navbar';
import { QuickViewModal } from './components/QuickViewModal';
import { TrustStrip } from './components/TrustStrip';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { ToastContainer } from './components/ui/ToastContainer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoreProvider, useStore } from './context/StoreContext';

function AppShell() {
  const { route } = useStore();

  return (
    <>
      {route === 'admin' ? (
        <ErrorBoundary>
          <AdminLayout />
        </ErrorBoundary>
      ) : (
        <div className="min-h-[100dvh] bg-[#090909] text-[#F5F5F0] flex flex-col">
          <Navbar />
          <main className="flex-1">
            <HeroSlider />
            <TrustStrip />
            <BestSellersSection />
          </main>
          <LuxuryFooter />

          {/* Storefront Interactive Overlays & Drawers */}
          <CartDrawer />
          <WishlistDrawer />
          <QuickViewModal />
          <AccountModal />
        </div>
      )}

      {/* Global Dark-Gold Toast Container (Shared across Storefront & Admin) */}
      <ToastContainer />
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </MotionConfig>
  );
}

export default App;
