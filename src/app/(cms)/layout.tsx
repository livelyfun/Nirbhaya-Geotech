export default function CmsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#F3F3F3] text-[#0A0A0A] flex flex-col">
      {children}
    </div>
  );
}
