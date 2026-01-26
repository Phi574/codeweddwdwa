import { Laptop, Monitor, Cpu, Keyboard, HardDrive, Mouse } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { motion } from 'motion/react';
import { useInView } from '@/app/hooks/useInView';

const categories = [
  {
    name: 'Laptop',
    icon: Laptop,
    count: 250,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    name: 'Màn hình',
    icon: Monitor,
    count: 180,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    name: 'PC Desktop',
    icon: Cpu,
    count: 120,
    color: 'bg-green-100 text-green-600',
  },
  {
    name: 'Bàn phím',
    icon: Keyboard,
    count: 200,
    color: 'bg-orange-100 text-orange-600',
  },
  {
    name: 'Ổ cứng',
    icon: HardDrive,
    count: 150,
    color: 'bg-red-100 text-red-600',
  },
  {
    name: 'Chuột',
    icon: Mouse,
    count: 180,
    color: 'bg-teal-100 text-teal-600',
  },
];

export function CategoryGrid() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-12 bg-gray-50 cursor-pointer" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-2">Danh mục sản phẩm</h2>
          <p className="text-gray-600">Khám phá các danh mục sản phẩm đa dạng</p>
        </motion.div>
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div key={category.name} variants={itemVariants}>
                <Card className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 hover:border-blue-200">
                  <motion.div
                    className="flex flex-col items-center text-center space-y-3"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.div
                      className={`${category.color} p-4 rounded-full transition-all duration-300`}
                      whileHover={{ scale: 1.15, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="h-6 w-6" />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold group-hover:text-blue-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-500">{category.count} sản phẩm</p>
                    </div>
                  </motion.div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}