import "./cms.css";
import { CmsThemeProvider } from "@/components/cms/CmsThemeProvider";

export default function CmsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <CmsThemeProvider>{children}</CmsThemeProvider>;
}
