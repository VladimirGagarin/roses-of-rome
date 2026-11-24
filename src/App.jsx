import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SiteHeader from "./ui/SiteHeader";
import SiteFooter from "./ui/SiteFooter";
import MiniTracker from "./ui/MiniTracker";
import LoadingOverlay from "./ui/LoadingOverlay";
import { useLoadingStore } from "./ui/loadingStore";

export default function App() {
  const location = useLocation();
  const routeKey = `${location.pathname}${location.search}${location.hash}`;
  const previousRouteRef = useRef(routeKey);
  const showLoading = useLoadingStore((s) => s.show);
  const hideLoading = useLoadingStore((s) => s.hide);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    if (routeKey === previousRouteRef.current) return;
    previousRouteRef.current = routeKey;
    showLoading("route", false);
    const timer = setTimeout(() => hideLoading("route"), 900);
    return () => clearTimeout(timer);
  }, [routeKey, showLoading, hideLoading]);

  useEffect(() => () => hideLoading("route"), [hideLoading]);

  return (
    <div className="app-shell">
      <SiteHeader />
      <main className="app-main">
        <Outlet />
      </main>
      <SiteFooter />
      <MiniTracker />
      <LoadingOverlay />
    </div>
  );
}
