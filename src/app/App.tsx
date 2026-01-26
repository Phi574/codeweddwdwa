import { useState, useEffect } from 'react';
import { Header } from '@/app/components/Header';
import { Hero } from '@/app/components/Hero';
import { CategoryGrid } from '@/app/components/CategoryGrid';
import { ProductGrid } from '@/app/components/ProductGrid';
import { Features } from '@/app/components/Features';
import { Footer } from '@/app/components/Footer';
import { CartSheet, CartItem } from '@/app/components/CartSheet';
import { LaptopCategoryPage } from '@/app/components/LaptopCategoryPage';
import { Product } from '@/app/components/ProductCard';
import { toast } from 'sonner';
import { Toaster } from '@/app/components/ui/sonner';
import { motion, AnimatePresence } from 'motion/react';

type Page = 'home' | 'laptop-category';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Add smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      
      if (existingItem) {
        toast.success('Đã cập nhật số lượng sản phẩm trong giỏ hàng');
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        toast.success('Đã thêm sản phẩm vào giỏ hàng');
        return [
          ...prevItems,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          },
        ];
      }
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
    toast.success('Đã xóa sản phẩm khỏi giỏ hàng');
  };

  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white">
      <Header 
        cartItemsCount={cartItemsCount} 
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={(page) => setCurrentPage(page as Page)}
      />
      
      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Hero />
            <div onClick={() => setCurrentPage('laptop-category')}>
              <CategoryGrid />
            </div>
            <ProductGrid onAddToCart={handleAddToCart} />
            <Features />
            <Footer />
          </motion.div>
        ) : (
          <motion.div
            key="laptop-category"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <LaptopCategoryPage
              onAddToCart={handleAddToCart}
              onBack={() => setCurrentPage('home')}
            />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      <CartSheet
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
      <Toaster />
    </div>
  );
}