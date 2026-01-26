import { ShoppingCart, Search, Menu, User, Heart, ChevronDown, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  onNavigate?: (page: string) => void;
}

interface SubCategory {
  name: string;
  items: string[];
}

const menuCategories: { [key: string]: SubCategory[] } = {
  laptop: [
    {
      name: 'Theo hãng',
      items: ['Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'MSI', 'Apple'],
    },
    {
      name: 'Theo mục đích',
      items: ['Gaming', 'Văn phòng', 'Đồ họa', 'Sinh viên', 'Mỏng nhẹ'],
    },
  ],
  pc: [
    {
      name: 'Loại PC',
      items: ['PC Gaming', 'PC Workstation', 'PC Văn phòng', 'PC Custom'],
    },
    {
      name: 'Theo CPU',
      items: ['Intel Core i9', 'Intel Core i7', 'AMD Ryzen 9', 'AMD Ryzen 7'],
    },
  ],
  display: [
    {
      name: 'Kích thước',
      items: ['24 inch', '27 inch', '32 inch', '34 inch+'],
    },
    {
      name: 'Công nghệ',
      items: ['4K UHD', 'Gaming 144Hz+', 'Cong', 'IPS'],
    },
  ],
  components: [
    {
      name: 'Linh kiện chính',
      items: ['CPU', 'VGA', 'RAM', 'Mainboard', 'SSD', 'HDD'],
    },
    {
      name: 'Tản nhiệt & PSU',
      items: ['Tản nhiệt khí', 'Tản nhiệt nước', 'Nguồn PSU', 'Case máy tính'],
    },
  ],
};

export function Header({ cartItemsCount, onCartClick, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? 'shadow-md' : 'border-b'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-4 gap-4">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              TechStore
            </h1>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            className="hidden md:flex flex-1 max-w-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
              <Input
                type="search"
                placeholder="Tìm kiếm sản phẩm..."
                className="pl-10 w-full focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <User className="h-5 w-5" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <Heart className="h-5 w-5" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="icon" className="relative" onClick={onCartClick}>
                <ShoppingCart className="h-5 w-5" />
                <AnimatePresence>
                  {cartItemsCount > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1"
                    >
                      <Badge className="h-5 w-5 flex items-center justify-center p-0 text-xs">
                        {cartItemsCount}
                      </Badge>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Mobile Search */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden pb-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Tìm kiếm sản phẩm..."
                  className="pl-10 w-full"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block pb-4">
          <ul className="flex items-center gap-8 text-sm">
            <motion.li whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
              <a href="#" className="font-medium text-blue-600 hover:text-blue-700">
                Trang chủ
              </a>
            </motion.li>
            {[
              { key: 'laptop', label: 'Laptop' },
              { key: 'pc', label: 'PC Desktop' },
              { key: 'display', label: 'Màn hình' },
              { key: 'components', label: 'Linh kiện' },
            ].map((item) => (
              <motion.li
                key={item.key}
                className="relative"
                onMouseEnter={() => setActiveMenu(item.key)}
                onMouseLeave={() => setActiveMenu(null)}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <a
                  href="#"
                  className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                  onClick={(e) => {
                    if (item.key === 'laptop' && onNavigate) {
                      e.preventDefault();
                      onNavigate('laptop-category');
                    }
                  }}
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4" />
                </a>
                <AnimatePresence>
                  {activeMenu === item.key && (
                    <motion.div
                      className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border p-6 min-w-[500px]"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="grid grid-cols-2 gap-6">
                        {menuCategories[item.key]?.map((category, idx) => (
                          <motion.div
                            key={category.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                          >
                            <h4 className="font-semibold text-gray-900 mb-3">{category.name}</h4>
                            <ul className="space-y-2">
                              {category.items.map((subItem) => (
                                <li key={subItem}>
                                  <a
                                    href="#"
                                    className="text-gray-600 hover:text-blue-600 hover:translate-x-1 inline-block transition-all"
                                  >
                                    {subItem}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            ))}
            <motion.li whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
              <a href="#" className="hover:text-blue-600 transition-colors">
                Phụ kiện
              </a>
            </motion.li>
            <motion.li whileHover={{ y: -2, scale: 1.05 }} transition={{ duration: 0.2 }}>
              <a href="#" className="text-red-600 font-medium hover:text-red-700">
                🔥 Khuyến mãi
              </a>
            </motion.li>
          </ul>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              className="lg:hidden pb-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ul className="space-y-3 text-sm">
                {['Trang chủ', 'Laptop', 'PC Desktop', 'Màn hình', 'Linh kiện', 'Phụ kiện', 'Khuyến mãi'].map(
                  (item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <a href="#" className="block py-2 hover:text-blue-600 transition-colors">
                        {item}
                      </a>
                    </motion.li>
                  )
                )}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}