import React, { useEffect, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { ProductCard } from './ProductCard';
import { productsApi } from '../api/api';
import { Product, useStore } from '../store/useStore';

// Constants for virtualization configuration
const PRODUCTS_PER_ROW = 4;
const ESTIMATED_ROW_HEIGHT = 320;
const OVERSCAN_ROWS = 5;
const CONTAINER_HEIGHT = 'calc(100vh - 200px)';

// Helper function to get products for a specific row
const getRowProducts = (
  products: Product[],
  rowIndex: number,
  productsPerRow: number
): Product[] => {
  const startIndex = rowIndex * productsPerRow;
  const endIndex = startIndex + productsPerRow;
  return products.slice(startIndex, endIndex);
};

// Helper function to calculate total rows needed
const calculateTotalRows = (totalProducts: number, productsPerRow: number): number => {
  return Math.ceil(totalProducts / productsPerRow);
};

export const ProductList: React.FC = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const parentRef = React.useRef<HTMLDivElement>(null);

  const { currentCategory, searchQuery, setSelectedProduct } = useStore();

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Fetch all pages to enable client-side virtualization
        const response = await productsApi.getAll({
          limit: 2000,
          category: currentCategory || undefined,
          search: searchQuery || undefined,
        });
        setAllProducts(response.data.products);
        setTotal(response.data.pagination.total);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentCategory, searchQuery]);

  // Virtual scrolling setup
  const totalRows = calculateTotalRows(allProducts.length, PRODUCTS_PER_ROW);
  const rowVirtualizer = useVirtualizer({
    count: totalRows,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ESTIMATED_ROW_HEIGHT,
    overscan: OVERSCAN_ROWS,
  });

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="mb-4 text-sm text-gray-600">
        Showing {allProducts.length} of {total} products
      </div>

      <div
        ref={parentRef}
        className="flex-1 overflow-auto"
        style={{ height: CONTAINER_HEIGHT }}
      >
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: '100%',
            position: 'relative',
          }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const rowProducts = getRowProducts(
              allProducts,
              virtualRow.index,
              PRODUCTS_PER_ROW
            );

            return (
              <div
                key={virtualRow.key}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: `${virtualRow.size}px`,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
                  {rowProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onClick={() => handleProductClick(product)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
