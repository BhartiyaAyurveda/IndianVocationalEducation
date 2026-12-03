import {
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Car,
  ChartColumnIncreasing,
  ConciergeBell,
  CreditCard,
  FileBadge,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  Laptop,
  Leaf,
  Monitor,
  Network,
  Presentation,
  Scissors,
  Search,
  Settings,
  Shirt,
  User,
  Users,
  type LucideProps,
} from "lucide-react";

const icons = {
  graduation: GraduationCap,
  landmark: Landmark,
  book: BookOpen,
  award: Award,
  settings: Settings,
  users: Users,
  badge: BadgeCheck,
  chart: ChartColumnIncreasing,
  laptop: Laptop,
  heart: HeartPulse,
  hotel: ConciergeBell,
  scissors: Scissors,
  shirt: Shirt,
  hardhat: HardHat,
  car: Car,
  leaf: Leaf,
  network: Network,
  user: User,
  search: Search,
  card: CreditCard,
  presentation: Presentation,
  monitor: Monitor,
  certificate: FileBadge,
  briefcase: BriefcaseBusiness,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name];
  return <Cmp aria-hidden="true" {...props} />;
}
