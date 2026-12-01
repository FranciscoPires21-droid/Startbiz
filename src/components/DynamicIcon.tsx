import React from 'react';
import {
  Laptop,
  Utensils,
  ShoppingBag,
  Briefcase,
  GraduationCap,
  Activity,
  Sparkles,
  HeartPulse,
  Hammer,
  Lightbulb,
  Palette,
  DollarSign,
  Users,
  Megaphone,
  TrendingUp,
  CheckSquare,
  Building2,
  CheckCircle2,
  Circle,
  Leaf,
  Sprout,
  Feather,
  Shirt,
  Recycle,
  Globe,
  Gem,
  Smile,
  Zap,
  Coffee,
  Heart,
  Flame,
  Shield,
  Award,
  Package,
  Rocket,
  Camera,
  Music,
  Scissors,
  Car,
  Compass,
  Anchor,
  Gift,
  Sun,
  Store,
  Smartphone,
} from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'Leaf':
      return <Leaf className={className} />;
    case 'Sprout':
      return <Sprout className={className} />;
    case 'Feather':
      return <Feather className={className} />;
    case 'Shirt':
      return <Shirt className={className} />;
    case 'Recycle':
      return <Recycle className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'Gem':
      return <Gem className={className} />;
    case 'Smile':
      return <Smile className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'Coffee':
      return <Coffee className={className} />;
    case 'Heart':
      return <Heart className={className} />;
    case 'Flame':
      return <Flame className={className} />;
    case 'Shield':
      return <Shield className={className} />;
    case 'Award':
      return <Award className={className} />;
    case 'Package':
      return <Package className={className} />;
    case 'Rocket':
      return <Rocket className={className} />;
    case 'Camera':
      return <Camera className={className} />;
    case 'Music':
      return <Music className={className} />;
    case 'Scissors':
      return <Scissors className={className} />;
    case 'Car':
      return <Car className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'Anchor':
      return <Anchor className={className} />;
    case 'Gift':
      return <Gift className={className} />;
    case 'Sun':
      return <Sun className={className} />;
    case 'Store':
      return <Store className={className} />;
    case 'Smartphone':
      return <Smartphone className={className} />;
    case 'Laptop':
      return <Laptop className={className} />;
    case 'Utensils':
      return <Utensils className={className} />;
    case 'ShoppingBag':
      return <ShoppingBag className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'HeartPulse':
      return <HeartPulse className={className} />;
    case 'Hammer':
      return <Hammer className={className} />;
    case 'Lightbulb':
      return <Lightbulb className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'DollarSign':
      return <DollarSign className={className} />;
    case 'Users':
      return <Users className={className} />;
    case 'Megaphone':
      return <Megaphone className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'CheckSquare':
      return <CheckSquare className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'CheckCircle2':
      return <CheckCircle2 className={className} />;
    case 'Circle':
      return <Circle className={className} />;
    default:
      return <Building2 className={className} />;
  }
};
