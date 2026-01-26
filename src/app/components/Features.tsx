import { Truck, Shield, Headphones, CreditCard } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { motion } from 'motion/react';
import { useInView } from '@/app/hooks/useInView';

const features = [
  {
    icon: Truck,
    title: 'Giao hàng miễn phí',
    description: 'Miễn phí vận chuyển cho đơn hàng trên 5 triệu',
  },
  {
    icon: Shield,
    title: 'Bảo hành chính hãng',
    description: 'Bảo hành 12-36 tháng từ nhà sản xuất',
  },
  {
    icon: Headphones,
    title: 'Hỗ trợ 24/7',
    description: 'Đội ngũ hỗ trợ nhiệt tình, giải đáp mọi thắc mắc',
  },
  {
    icon: CreditCard,
    title: 'Thanh toán an toàn',
    description: 'Hỗ trợ nhiều hình thức thanh toán tiện lợi',
  },
];

export function Features() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-12 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} variants={itemVariants}>
                <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 group border-2 hover:border-blue-200">
                  <motion.div
                    className="flex justify-center mb-4"
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="bg-blue-100 text-blue-600 p-4 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all duration-300"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="h-8 w-8" />
                    </motion.div>
                  </motion.div>
                  <h3 className="font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
