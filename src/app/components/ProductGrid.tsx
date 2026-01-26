import { ProductCard, Product } from '@/app/components/ProductCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { motion } from 'motion/react';
import { useInView } from '@/app/hooks/useInView';

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
}

export function ProductGrid({ onAddToCart }: ProductGridProps) {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  const laptops: Product[] = [
    {
      id: '1',
      name: 'Laptop Dell XPS 15 - Intel Core i7-12700H, RAM 16GB, SSD 512GB',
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
      name: 'Laptop ASUS ROG Strix G16 - Intel Core i7-13650HX, RTX 4060',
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
      name: 'Laptop Lenovo ThinkPad X1 Carbon Gen 11 - Intel Core i5',
      price: 28990000,
      image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjkzMDMwODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.6,
      reviews: 145,
      inStock: true,
    },
  ];

  const desktops: Product[] = [
    {
      id: '5',
      name: 'PC Gaming RGB - Intel Core i7-13700K, RTX 4070 Ti, RAM 32GB',
      price: 45990000,
      originalPrice: 52990000,
      image: 'https://images.unsplash.com/photo-1678691683378-15f1da95c21e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBkZXNrdG9wJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzY5MzMxODYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      reviews: 312,
      inStock: true,
      badge: 'BÁN CHẠY',
    },
    {
      id: '6',
      name: 'PC Workstation - AMD Ryzen 9 7950X, RTX 4090, RAM 64GB',
      price: 89990000,
      image: 'https://images.unsplash.com/photo-1678691683378-15f1da95c21e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBkZXNrdG9wJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzY5MzMxODYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      reviews: 89,
      inStock: true,
    },
    {
      id: '7',
      name: 'PC Office - Intel Core i5-12400, RAM 16GB, SSD 512GB',
      price: 15990000,
      originalPrice: 18990000,
      image: 'https://images.unsplash.com/photo-1678691683378-15f1da95c21e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBkZXNrdG9wJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzY5MzMxODYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.5,
      reviews: 234,
      inStock: true,
    },
    {
      id: '8',
      name: 'PC Gaming Budget - AMD Ryzen 5 5600, RTX 3060',
      price: 22990000,
      image: 'https://images.unsplash.com/photo-1678691683378-15f1da95c21e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBkZXNrdG9wJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzY5MzMxODYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.6,
      reviews: 189,
      inStock: true,
    },
  ];

  const monitors: Product[] = [
    {
      id: '9',
      name: 'Màn hình LG UltraGear 27" 4K 144Hz IPS Gaming',
      price: 12990000,
      originalPrice: 15990000,
      image: 'https://images.unsplash.com/photo-1761954090578-f440c37ac4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMG1vbml0b3IlMjBkaXNwbGF5fGVufDF8fHx8MTc2OTM0Nzc0OXww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.8,
      reviews: 423,
      inStock: true,
      badge: 'NEW',
    },
    {
      id: '10',
      name: 'Màn hình Dell UltraSharp 32" 4K IPS cho đồ họa',
      price: 18990000,
      image: 'https://images.unsplash.com/photo-1761954090578-f440c37ac4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMG1vbml0b3IlMjBkaXNwbGF5fGVufDF8fHx8MTc2OTM0Nzc0OXww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      reviews: 267,
      inStock: true,
    },
    {
      id: '11',
      name: 'Màn hình ASUS TUF Gaming 24" 165Hz Curved',
      price: 5990000,
      originalPrice: 7990000,
      image: 'https://images.unsplash.com/photo-1761954090578-f440c37ac4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMG1vbml0b3IlMjBkaXNwbGF5fGVufDF8fHx8MTc2OTM0Nzc0OXww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.7,
      reviews: 534,
      inStock: true,
    },
    {
      id: '12',
      name: 'Màn hình Samsung Odyssey G7 28" 4K 144Hz',
      price: 16990000,
      image: 'https://images.unsplash.com/photo-1761954090578-f440c37ac4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMG1vbml0b3IlMjBkaXNwbGF5fGVufDF8fHx8MTc2OTM0Nzc0OXww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.8,
      reviews: 298,
      inStock: true,
    },
  ];

  const accessories: Product[] = [
    {
      id: '13',
      name: 'Bàn phím cơ Keychron K8 Pro - QMK/VIA, Hot-swap',
      price: 3290000,
      originalPrice: 3990000,
      image: 'https://images.unsplash.com/photo-1722437697506-2f42ab2ec3ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFjY2Vzc29yaWVzJTIwa2V5Ym9hcmR8ZW58MXx8fHwxNzY5Mjk5OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      reviews: 678,
      inStock: true,
      badge: 'HOT',
    },
    {
      id: '14',
      name: 'Chuột Logitech MX Master 3S - Wireless',
      price: 2490000,
      image: 'https://images.unsplash.com/photo-1722437697506-2f42ab2ec3ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFjY2Vzc29yaWVzJTIwa2V5Ym9hcmR8ZW58MXx8fHwxNzY5Mjk5OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.8,
      reviews: 891,
      inStock: true,
    },
    {
      id: '15',
      name: 'Tai nghe SteelSeries Arctis Nova Pro Wireless',
      price: 8990000,
      image: 'https://images.unsplash.com/photo-1722437697506-2f42ab2ec3ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFjY2Vzc29yaWVzJTIwa2V5Ym9hcmR8ZW58MXx8fHwxNzY5Mjk5OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.7,
      reviews: 345,
      inStock: true,
    },
    {
      id: '16',
      name: 'Webcam Logitech Brio 4K Ultra HD',
      price: 4990000,
      originalPrice: 5990000,
      image: 'https://images.unsplash.com/photo-1722437697506-2f42ab2ec3ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFjY2Vzc29yaWVzJTIwa2V5Ym9hcmR8ZW58MXx8fHwxNzY5Mjk5OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.6,
      reviews: 234,
      inStock: true,
    },
  ];

  return (
    <section className="py-12" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-2">Sản phẩm nổi bật</h2>
          <p className="text-gray-600">Khám phá các sản phẩm chất lượng cao với giá tốt nhất</p>
        </motion.div>

        <Tabs defaultValue="all" className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-5 mb-8">
              <TabsTrigger value="all">Tất cả</TabsTrigger>
              <TabsTrigger value="laptops">Laptop</TabsTrigger>
              <TabsTrigger value="desktops">PC</TabsTrigger>
              <TabsTrigger value="monitors">Màn hình</TabsTrigger>
              <TabsTrigger value="accessories">Phụ kiện</TabsTrigger>
            </TabsList>
          </motion.div>

          <TabsContent value="all">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...laptops.slice(0, 2), ...desktops.slice(0, 2), ...monitors.slice(0, 2), ...accessories.slice(0, 2)].map(
                (product) => (
                  <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
                )
              )}
            </div>
          </TabsContent>

          <TabsContent value="laptops">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {laptops.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="desktops">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {desktops.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="monitors">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {monitors.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="accessories">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {accessories.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
