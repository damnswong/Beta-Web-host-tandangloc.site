import React, { Component, ReactNode, ErrorInfo, useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Services } from './components/Services';
import { Coverage } from './components/Coverage';
import { Landscape } from './components/Landscape';
import { Why } from './components/Why';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';

// Error Boundary Component
interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorInfo: string;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorInfo: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorInfo: error.message };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black flex items-center justify-center p-10 text-center">
          <div className="max-w-md">
            <h1 className="font-display text-3xl text-amber mb-4">Waduh, ada kendala teknis.</h1>
            <p className="text-white/50 mb-6">Terjadi kesalahan saat memuat aplikasi. Silakan coba muat ulang halaman.</p>
            <pre className="bg-surface p-4 text-xs text-red-400 overflow-auto text-left mb-6">
              {this.state.errorInfo}
            </pre>
            <button 
              onClick={() => window.location.reload()}
              className="font-cond text-sm tracking-widest uppercase bg-amber text-black px-8 py-3 hover:bg-amber-light transition-colors"
            >
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  // Intersection observer for fade-up animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.fade-up');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <ErrorBoundary>
      <div className="relative">
        <Navbar onOpenDashboard={() => setIsDashboardOpen(true)} />
        
        <main>
          <Hero />
          <Stats />
          <Services />
          <Coverage />
          <Landscape />
          <Why />
          <FAQ />
          <CTA />
        </main>

        <Footer />

        <Dashboard 
          isOpen={isDashboardOpen} 
          onClose={() => setIsDashboardOpen(false)} 
        />
      </div>
    </ErrorBoundary>
  );
}
