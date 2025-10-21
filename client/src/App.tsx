import React, { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Sidebar } from './components/Sidebar';
import { ProductList } from './components/ProductList';
import { ProductDesigner } from './components/ProductDesigner';
import { Cart } from './components/Cart';
import { LogoManager } from './components/LogoManager';
import { useStore } from './store/useStore';
import { logosApi } from './api/api';

function App() {
  const { selectedProduct, setSelectedProduct, setLogos } = useStore();
  const [showLogoManager, setShowLogoManager] = useState(false);

  // Load logos on mount
  useEffect(() => {
    const loadLogos = async () => {
      try {
        const response = await logosApi.getAll();
        setLogos(response.data);
      } catch (error) {
        console.error('Error loading logos:', error);
      }
    };

    loadLogos();
  }, [setLogos]);

  return (
    <div className="h-screen flex flex-col">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Promotional Products POS</h1>
              <p className="text-primary-100 text-sm mt-1">
                Design custom promotional products with your logos
              </p>
            </div>
            <button
              onClick={() => setShowLogoManager(!showLogoManager)}
              className="bg-white text-primary-700 px-4 py-2 rounded-lg font-semibold hover:bg-primary-50 transition"
            >
              {showLogoManager ? 'Show Products' : 'Manage Logos'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto bg-gray-50 p-6">
          {showLogoManager ? (
            <LogoManager />
          ) : (
            <ProductList />
          )}
        </main>
      </div>

      {/* Product Designer Modal */}
      {selectedProduct && (
        <ProductDesigner
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Cart */}
      <Cart />
    </div>
  );
}

export default App;
