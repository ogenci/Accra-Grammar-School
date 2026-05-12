import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useCallback, lazy, Suspense } from "react";

const NotFound = lazy(() => import("@/pages/not-found"));
const Home = lazy(() => import("@/pages/home"));
const About = lazy(() => import("@/pages/about"));
const Admissions = lazy(() => import("@/pages/admissions"));
const Academics = lazy(() => import("@/pages/academics"));
const CampusLife = lazy(() => import("@/pages/campus-life"));
const Insights = lazy(() => import("@/pages/insights"));
const Contact = lazy(() => import("@/pages/contact"));

const queryClient = new QueryClient();

function scrollToHash(hash: string) {
  const id = hash.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function ScrollToAnchor() {
  const [location] = useLocation();

  const handleScroll = useCallback(() => {
    const hash = window.location.hash;
    if (hash) {
      // First attempt
      setTimeout(() => scrollToHash(hash), 100);
      // Second attempt (for slower lazy loads)
      setTimeout(() => scrollToHash(hash), 500);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  // Fires on cross-page navigation
  useEffect(() => {
    handleScroll();
  }, [location, handleScroll]);

  // Fires on same-page hash changes (e.g. clicking #section while already on that page)
  useEffect(() => {
    window.addEventListener("hashchange", handleScroll);
    return () => window.removeEventListener("hashchange", handleScroll);
  }, [handleScroll]);

  return null;
}

function Router() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen bg-background text-primary font-serif">
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
          Loading...
        </div>
      </div>
    }>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/admissions" component={Admissions} />
        <Route path="/academics" component={Academics} />
        <Route path="/campus-life" component={CampusLife} />
        <Route path="/insights" component={Insights} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <ScrollToAnchor />
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
