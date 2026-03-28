import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Zap, 
  Globe, 
  ArrowRight,
  ChevronRight,
  Users,
  Package,
  Truck,
  Layers,
  Search
} from 'lucide-react';
import { motion } from 'framer-motion';

function AnimatedCounter({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

function FeatureCard({ icon: Icon, title, description, href }: { icon: any; title: string; description: string; href: string }) {
  return (
    <Link 
      to={href}
      className="group p-6 bg-surface-50 border border-surface-200 rounded-xl hover:border-primary/50 transition-all duration-300 card-hover"
    >
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-lg font-medium text-white mb-2 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm text-surface-400 mb-4">{description}</p>
      <span className="inline-flex items-center gap-1 text-sm text-primary group-hover:gap-2 transition-all">
        Learn more <ChevronRight className="w-4 h-4" />
      </span>
    </Link>
  );
}

export default function Landing() {
  const stats = [
    { value: 450000, suffix: '+', label: 'Uniform SKUs', icon: Layers },
    { value: 8000, suffix: '+', label: 'Brands', icon: Globe },
    { value: 2, suffix: ' Weeks', label: 'Avg Production', icon: Truck },
    { value: 99.5, suffix: '%', label: 'Order Accuracy', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-8"
          >
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">B2B Uniform Sourcing Reimagined</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Outfit Your <span className="text-primary">Entire Workforce</span>
          </motion.h1>
          <p className="text-lg md:text-xl text-surface-400 mb-10 max-w-2xl mx-auto">
            The largest marketplace for workwear, healthcare scrubs, and safety apparel. 
            Streamlined RFQs, bulk pricing, and custom branding at scale.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products" className="btn btn-primary px-8 py-4">
              <Search className="w-5 h-5" /> Browse Catalog
            </Link>
            <Link to="/register" className="btn btn-secondary px-8 py-4">
              <ArrowRight className="w-5 h-5" /> Start Sourcing
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={i} className="text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-display font-bold text-white">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-surface-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={Layers} 
              title="Custom Branding" 
              description="High-quality embroidery, screen printing, and heat-press patches for any garment." 
              href="/rfq" 
            />
            <FeatureCard 
              icon={Users} 
              title="Employee Portals" 
              description="Custom storefronts for your employees to order their own approved uniform sets." 
              href="/register" 
            />
            <FeatureCard 
              icon={Package} 
              title="Inventory Management" 
              description="Hold stock in our global warehouses for JIT delivery to your distributed teams." 
              href="/dashboard" 
            />
          </div>
        </div>
      </section>
    </div>
  );
}
