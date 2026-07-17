import {
  Scroll,
  Mountain,
  Atom,
  Bird,
  Cpu,
  UserRound,
  Landmark,
  Fish,
  type LucideIcon,
} from "lucide-react";
import type { CategoryGroup } from "../content/types";

const map: Record<CategoryGroup, LucideIcon> = {
  History: Scroll,
  Geography: Mountain,
  Science: Atom,
  Biology: Bird,
  Technology: Cpu,
  People: UserRound,
  Civilizations: Landmark,
  Species: Fish,
};

export default function CategoryIcon({
  category,
  className = "h-5 w-5",
}: {
  category: CategoryGroup;
  className?: string;
}) {
  const Icon = map[category] ?? Scroll;
  return <Icon className={className} aria-hidden="true" />;
}
