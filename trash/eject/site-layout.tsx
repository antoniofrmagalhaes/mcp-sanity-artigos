import EjectSiteFooter from "./site-footer";
import EjectSiteHeader from "./site-header";

export default function EjectSiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <EjectSiteHeader />
      <main className="flex-1">{children}</main>
      <EjectSiteFooter />
    </div>
  );
}
