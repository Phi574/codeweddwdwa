import { useState } from 'react';
import { ProductCard, Product } from '@/app/components/ProductCard';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Slider } from '@/app/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from '@/app/hooks/useInView';

interface LaptopCategoryPageProps {
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

const brands = [
  { id: 'dell', name: 'Dell', count: 45 },
  { id: 'hp', name: 'HP', count: 38 },
  { id: 'lenovo', name: 'Lenovo', count: 52 },
  { id: 'asus', name: 'ASUS', count: 67 },
  { id: 'acer', name: 'Acer', count: 34 },
  { id: 'msi', name: 'MSI', count: 29 },
  { id: 'apple', name: 'Apple', count: 18 },
];

const purposes = [
  { id: 'gaming', name: 'Gaming', icon: '🎮' },
  { id: 'office', name: 'Văn phòng', icon: '💼' },
  { id: 'design', name: 'Đồ họa', icon: '🎨' },
  { id: 'student', name: 'Sinh viên', icon: '🎓' },
  { id: 'ultrabook', name: 'Mỏng nhẹ', icon: '✨' },
];

const cpuOptions = ['Intel Core i3', 'Intel Core i5', 'Intel Core i7', 'Intel Core i9', 'AMD Ryzen 5', 'AMD Ryzen 7', 'AMD Ryzen 9', 'Apple M1/M2/M3'];
const ramOptions = ['8GB', '16GB', '32GB', '64GB'];
const storageOptions = ['256GB SSD', '512GB SSD', '1TB SSD', '2TB SSD'];

export function LaptopCategoryPage({ onAddToCart, onBack }: LaptopCategoryPageProps) {
  const { ref, isInView } = useInView({ threshold: 0.05 });
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedPurposes, setSelectedPurposes] = useState<string[]>([]);
  const [selectedCPUs, setSelectedCPUs] = useState<string[]>([]);
  const [selectedRAMs, setSelectedRAMs] = useState<string[]>([]);
  const [selectedStorages, setSelectedStorages] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 100000000]);
  const [sortBy, setSortBy] = useState('popular');

  const products: Product[] = [
    {
      id: '1',
      name: 'Laptop Dell XPS 15 - Intel Core i7-12700H, RAM 16GB, SSD 512GB, GTX 1650',
      price: 35990000,
      originalPrice: 42990000,
      image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjkzMDMwODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.8,
      reviews: 256,
      inStock: true,
      badge: 'HOT',
    },
    {
      id: '2',
      name: 'MacBook Pro 14" M3 Pro - RAM 18GB, SSD 512GB',
      price: 52990000,
      originalPrice: 59990000,
      image: 'https://images.unsplash.com/photo-1675668409245-955188b96bf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNib29rJTIwbGFwdG9wfGVufDF8fHx8MTc2OTM2OTI0OHww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      reviews: 489,
      inStock: true,
    },
    {
      id: '3',
      name: 'Laptop ASUS ROG Strix G16 - Intel Core i7-13650HX, RTX 4060, RAM 16GB',
      price: 42990000,
      originalPrice: 49990000,
      image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjkzMDMwODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.7,
      reviews: 178,
      inStock: true,
      badge: 'GAMING',
    },
    {
      id: '4',
      name: 'Laptop Lenovo ThinkPad X1 Carbon Gen 11 - Intel Core i5, RAM 16GB',
      price: 28990000,
      image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjkzMDMwODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.6,
      reviews: 145,
      inStock: true,
    },
    {
      id: '5',
      name: 'HP Pavilion Gaming 15 - Intel Core i5, GTX 1650, RAM 8GB, SSD 512GB',
      price: 18990000,
      originalPrice: 22990000,
      image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjkzMDMwODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.4,
      reviews: 234,
      inStock: true,
    },
    {
      id: '6',
      name: 'Acer Aspire 5 - AMD Ryzen 5, RAM 8GB, SSD 256GB - Laptop sinh viên',
      price: 12990000,
      originalPrice: 15990000,
      image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjkzMDMwODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.3,
      reviews: 189,
      inStock: true,
      badge: 'GIÁ TỐT',
    },
    {
      id: '7',
      name: 'MSI Creator Z16 - Intel Core i7, RTX 3060, RAM 32GB - Laptop đồ họa',
      price: 48990000,
      image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjkzMDMwODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      reviews: 156,
      inStock: true,
    },
    {
      id: '8',
      name: 'ASUS ZenBook 14 OLED - Intel Core i5, RAM 16GB, SSD 512GB - Mỏng nhẹ',
      price: 24990000,
      originalPrice: 28990000,
      image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjkzMDMwODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.7,
      reviews: 298,
      inStock: true,
    },
  ];

  const toggleBrand = (brandId: string) => {
    setSelectedBrands(prev =>
      prev.includes(brandId) ? prev.filter(id => id !== brandId) : [...prev, brandId]
    );
  };

  const togglePurpose = (purposeId: string) => {
    setSelectedPurposes(prev =>
      prev.includes(purposeId) ? prev.filter(id => id !== purposeId) : [...prev, purposeId]
    );
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedPurposes([]);
    setSelectedCPUs([]);
    setSelectedRAMs([]);
    setSelectedStorages([]);
    setPriceRange([0, 100000000]);
  };

  const activeFilterCount = selectedBrands.length + selectedPurposes.length + selectedCPUs.length + selectedRAMs.length + selectedStorages.length;

  const FilterSection = () => (
    <div className="space-y-6">
      {/* Brands */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="font-semibold mb-3 flex items-center justify-between">
          Hãng sản xuất
          {selectedBrands.length > 0 && (
            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
              {selectedBrands.length}
            </span>
          )}
        </h3>
        <div className="space-y-2">
          {brands.map((brand, idx) => (
            <motion.div
              key={brand.id}
              className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => toggleBrand(brand.id)}
            >
              <div className="flex items-center gap-2">
                <Checkbox
                  id={brand.id}
                  checked={selectedBrands.includes(brand.id)}
                  onCheckedChange={() => toggleBrand(brand.id)}
                />
                <label htmlFor={brand.id} className="cursor-pointer text-sm">
                  {brand.name}
                </label>
              </div>
              <span className="text-xs text-gray-500">({brand.count})</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Purpose */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="font-semibold mb-3">Mục đích sử dụng</h3>
        <div className="grid grid-cols-2 gap-2">
          {purposes.map((purpose, idx) => (
            <motion.div
              key={purpose.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card
                className={`p-3 cursor-pointer text-center transition-all ${
                  selectedPurposes.includes(purpose.id)
                    ? 'bg-blue-50 border-blue-500 border-2'
                    : 'hover:border-blue-200 border-2'
                }`}
                onClick={() => togglePurpose(purpose.id)}
              >
                <div className="text-2xl mb-1">{purpose.icon}</div>
                <div className="text-xs font-medium">{purpose.name}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Price Range */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="font-semibold mb-3">Khoảng giá</h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={100000000}
          step={1000000}
          className="mb-3"
        />
        <div className="flex justify-between text-sm text-gray-600">
          <span>{(priceRange[0] / 1000000).toFixed(0)}tr</span>
          <span>{(priceRange[1] / 1000000).toFixed(0)}tr</span>
        </div>
      </motion.div>

      {/* CPU */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="font-semibold mb-3">CPU</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {cpuOptions.map((cpu) => (
            <div key={cpu} className="flex items-center gap-2 hover:bg-gray-50 p-2 rounded-lg">
              <Checkbox
                id={cpu}
                checked={selectedCPUs.includes(cpu)}
                onCheckedChange={() => {
                  setSelectedCPUs(prev =>
                    prev.includes(cpu) ? prev.filter(c => c !== cpu) : [...prev, cpu]
                  );
                }}
              />
              <label htmlFor={cpu} className="cursor-pointer text-sm">
                {cpu}
              </label>
            </div>
          ))}
        </div>
      </motion.div>

      {/* RAM */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="font-semibold mb-3">RAM</h3>
        <div className="flex flex-wrap gap-2">
          {ramOptions.map((ram) => (
            <motion.button
              key={ram}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedRAMs.includes(ram)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
              onClick={() => {
                setSelectedRAMs(prev =>
                  prev.includes(ram) ? prev.filter(r => r !== ram) : [...prev, ram]
                );
              }}
            >
              {ram}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Storage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="font-semibold mb-3">Dung lượng</h3>
        <div className="flex flex-wrap gap-2">
          {storageOptions.map((storage) => (
            <motion.button
              key={storage}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedStorages.includes(storage)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
              onClick={() => {
                setSelectedStorages(prev =>
                  prev.includes(storage) ? prev.filter(s => s !== storage) : [...prev, storage]
                );
              }}
            >
              {storage}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {activeFilterCount > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Button
            variant="outline"
            className="w-full"
            onClick={clearAllFilters}
          >
            Xóa tất cả bộ lọc ({activeFilterCount})
          </Button>
        </motion.div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <motion.div
        className="bg-white border-b"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <button onClick={onBack} className="hover:text-blue-600 transition-colors">
              Trang chủ
            </button>
            <ChevronRight className="h-4 w-4" />
            <span className="font-medium">Laptop</span>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filter - Desktop */}
          <motion.aside
            className="hidden lg:block"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Bộ lọc</h2>
                <SlidersHorizontal className="h-5 w-5 text-gray-500" />
              </div>
              <FilterSection />
            </Card>
          </motion.aside>

          {/* Main Content */}
          <div className="lg:col-span-3" ref={ref}>
            {/* Header */}
            <motion.div
              className="bg-white rounded-lg p-6 mb-6 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold mb-2">Laptop</h1>
                  <p className="text-gray-600">
                    Hiển thị {products.length} sản phẩm
                  </p>
                </div>
                <div className="flex gap-3">
                  {/* Mobile Filter Button */}
                  <Button
                    variant="outline"
                    className="lg:hidden"
                    onClick={() => setIsMobileFilterOpen(true)}
                  >
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Bộ lọc
                    {activeFilterCount > 0 && (
                      <span className="ml-2 bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                  
                  {/* Sort */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popular">Phổ biến nhất</SelectItem>
                      <SelectItem value="newest">Mới nhất</SelectItem>
                      <SelectItem value="price-asc">Giá thấp → cao</SelectItem>
                      <SelectItem value="price-desc">Giá cao → thấp</SelectItem>
                      <SelectItem value="rating">Đánh giá cao</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </motion.div>

            {/* Products Grid */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                >
                  <ProductCard product={product} onAddToCart={onAddToCart} />
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <motion.div
              className="mt-8 flex justify-center"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((page) => (
                  <motion.button
                    key={page}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 rounded-lg font-medium transition-all ${
                      page === 1
                        ? 'bg-blue-600 text-white'
                        : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
            />
            <motion.div
              className="fixed inset-y-0 left-0 w-80 bg-white z-50 overflow-y-auto lg:hidden"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: 'spring', damping: 25 }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Bộ lọc</h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMobileFilterOpen(false)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <FilterSection />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
