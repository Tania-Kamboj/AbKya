// The frame around every page: 3D background, navbar, footer and pop-ups.
import { Outlet } from "react-router";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { ScrollToTop } from "../components/layout/ScrollToTop";
import { TabBar } from "../components/layout/TabBar";
import { Toast } from "../components/ui/Toast";
import { Assistant } from "../features/assistant/components/AskButton";
import { LoginSheet } from "../features/auth/components/LoginSheet";
import { SearchOverlay } from "../features/search/components/SearchOverlay";
import { Backdrop } from "../three/Backdrop";

export function RootLayout() {
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      <ScrollToTop />
      <Backdrop />
      <Navbar />
      <main id="content" className="min-h-[70dvh]"><Outlet /></main>
      <Footer />
      <TabBar />
      <SearchOverlay />
      <Assistant />
      <LoginSheet />
      <Toast />
    </>
  );
}
