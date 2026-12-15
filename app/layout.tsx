import type { Metadata } from "next";
import { Navigation } from "./components/Navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Color Simulator",
  description: "RGB の色の変化を一覧表示します。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body>
        <header className="header rgb-header">
          <div className="header-inner">
            <Navigation />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
