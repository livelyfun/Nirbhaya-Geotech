import {
  Armchair,
  BadgeDollarSign,
  Building2,
  Calculator,
  Compass,
  DraftingCompass,
  FlaskConical,
  HardHat,
  Map,
} from "lucide-react";
import type { Service } from "@/types/cms";

interface ServiceIconProps {
  name: Service["iconName"];
  className?: string;
}

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  switch (name) {
    case "soil":
      return <FlaskConical className={className} />;
    case "structure":
      return <Building2 className={className} />;
    case "planning":
      return <Map className={className} />;
    case "construction":
      return <HardHat className={className} />;
    case "architecture":
      return <DraftingCompass className={className} />;
    case "interior":
      return <Armchair className={className} />;
    case "estimate":
      return <Calculator className={className} />;
    case "valuation":
      return <BadgeDollarSign className={className} />;
    case "survey":
      return <Compass className={className} />;
  }
}
