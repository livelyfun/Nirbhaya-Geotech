import {
  Activity,
  Building2,
  FlaskConical,
  HardHat,
  Layers,
  Mountain,
} from "lucide-react";
import type { Service } from "@/types/cms";

interface ServiceIconProps {
  name: Service["iconName"];
  className?: string;
}

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  switch (name) {
    case "drill":
      return <HardHat className={className} />;
    case "mountain":
      return <Mountain className={className} />;
    case "flask":
      return <FlaskConical className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "building":
      return <Building2 className={className} />;
    case "waves":
      return <Activity className={className} />;
  }
}
