export const metadata = {
  title: "WWE Fantasy League",
  description: "Fantasy WWE league based on real WWE programming.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "WWE Fantasy"
  },
  themeColor: "#111111",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1
  },
  icons: {
    apple: "/icons/icon-192.png"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#111111", color: "white" }}>
        {children}
      </body>
    </html>
  );
}