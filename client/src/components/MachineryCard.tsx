import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Eye, Sparkles, MapPin, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Machinery } from '@/api/machinery';

interface MachineryCardProps {
  machinery: Machinery;
  onQuickInquiry: (machinery: Machinery) => void;
  index?: number;
}

export const MachineryCard: React.FC<MachineryCardProps> = ({
  machinery,
  onQuickInquiry,
  index = 0,
}) => {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseXVal = e.clientX - rect.left;
    const mouseYVal = e.clientY - rect.top;

    const xPct = mouseXVal / width - 0.5;
    const yPct = mouseYVal / height - 0.5;

    x.set(xPct);
    y.set(yPct);

    setMousePosition({ x: mouseXVal, y: mouseYVal });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
      },
    },
  };

  const buttonVariants = {
    idle: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  };

  const conditionColor = {
    New: 'bg-green-500 hover:bg-green-600',
    Used: 'bg-yellow-500 hover:bg-yellow-600',
    Refurbished: 'bg-blue-500 hover:bg-blue-600',
  };

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.02 }}
      onMouseMove={handleMouseMove}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={handleMouseLeave}
      className="group relative perspective-1000"
    >
      {/* Magnetic effect overlay */}
      <motion.div
        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        animate={{
          background: isHovered
            ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
            : 'transparent',
        }}
      />

      <Card className="relative overflow-hidden border-0 shadow-md hover:shadow-2xl transition-all duration-500 bg-card backdrop-blur-sm">
        {/* Animated gradient border */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Image section with enhanced effects */}
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 h-48">
          <motion.img
            src={machinery.image}
            alt={machinery.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Condition badge with glow effect */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute top-3 right-3"
          >
            <Badge className={`${conditionColor[machinery.condition]} shadow-lg border-2 border-white/50 backdrop-blur-sm`}>
              <Sparkles className="w-3 h-3 mr-1" />
              {machinery.condition}
            </Badge>
          </motion.div>

          {/* Floating particles effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-orange-400 rounded-full"
                initial={{
                  x: Math.random() * 100 + '%',
                  y: Math.random() * 100 + '%',
                  scale: 0,
                }}
                animate={{
                  scale: [0, 1, 0],
                  y: [null, '-20px'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </motion.div>
        </div>

        <CardHeader className="pb-3 relative z-10">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <CardTitle className="text-sm font-semibold line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                  {machinery.name}
                </CardTitle>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <CardDescription className="text-xs mt-1 text-muted-foreground">
                  {machinery.brand} • {machinery.year}
                </CardDescription>
              </motion.div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pb-3 relative z-10">
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center justify-between">
              <motion.span
                className="text-lg font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                ${machinery.price.toLocaleString()}
              </motion.span>
              <div className="flex items-center gap-1">
                <motion.span
                  className="text-sm font-medium text-amber-500"
                  whileHover={{ scale: 1.1 }}
                >
                  ⭐ {machinery.rating}
                </motion.span>
                <span className="text-xs text-muted-foreground">({machinery.reviews})</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span>{machinery.location}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span>Year {machinery.year}</span>
              </div>
            </div>
          </motion.div>
        </CardContent>

        <CardFooter className="flex gap-2 pt-3 relative z-10">
          <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
            <Button
              size="sm"
              variant="outline"
              className="flex-1 border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-all duration-300"
              onClick={() => navigate(`/machinery/${machinery._id}`)}
            >
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
          </motion.div>

          <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
            <Button
              size="sm"
              className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => onQuickInquiry(machinery)}
            >
              Quote
            </Button>
          </motion.div>

          <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
            <Button
              size="sm"
              variant="ghost"
              className="hover:bg-green-50 hover:text-green-600 transition-all duration-300"
              onClick={() => onQuickInquiry(machinery)}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
