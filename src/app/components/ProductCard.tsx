import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { motion } from 'motion/react';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
    >
      <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-blue-200">
        <div className="relative overflow-hidden bg-gray-100">
          {product.badge && (
            <motion.div
              initial={{ x: -100 }}
              animate={{ x: 0 }}
              transition={{ type: 'spring', stiffness: 100 }}
            >
              <Badge className="absolute top-2 left-2 z-10 bg-red-500">
                {product.badge}
              </Badge>
            </motion.div>
          )}
          {discount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.1 }}
            >
              <Badge className="absolute top-2 right-2 z-10 bg-green-500">
                -{discount}%
              </Badge>
            </motion.div>
          )}
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 bg-white/90 hover:bg-white backdrop-blur-sm"
            >
              <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <Heart className="h-4 w-4" />
              </motion.div>
            </Button>
          </motion.div>
        </div>
        <div className="p-4 space-y-3">
          <h3 className="font-semibold text-sm line-clamp-2 min-h-[2.5rem] group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Star
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </motion.div>
              ))}
            </div>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <motion.span
                className="text-xl font-bold text-red-600"
                whileHover={{ scale: 1.05 }}
              >
                {product.price.toLocaleString('vi-VN')}₫
              </motion.span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  {product.originalPrice.toLocaleString('vi-VN')}₫
                </span>
              )}
            </div>
          </div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              className="w-full shadow-md hover:shadow-lg transition-all duration-300"
              size="sm"
              disabled={!product.inStock}
              onClick={() => onAddToCart(product)}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              {product.inStock ? 'Thêm vào giỏ' : 'Hết hàng'}
            </Button>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
}
