"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ObsidianPrismScene = dynamic(() => import("./ObsidianPrismScene"), {
  ssr: false,
  loading: () => <ObsidianFallback />,
});

function ObsidianFallback() {
  return (
    <div
      className="h-full w-full"
      style={{
        background:
          "radial-gradient(ellipse 65% 55% at 50% 42%, rgba(56, 189, 248, 0.08), rgba(5, 5, 7, 1) 72%)",
      }}
    />
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <ObsidianFallback />;
    }
    return this.props.children;
  }
}

export function SceneWrapper() {
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) {
        const t = setTimeout(() => setWebglReady(false), 0);
        return () => clearTimeout(t);
      }
    } catch {
      const t = setTimeout(() => setWebglReady(false), 0);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    >
      {webglReady ? (
        <WebGLErrorBoundary>
          <ObsidianPrismScene />
        </WebGLErrorBoundary>
      ) : (
        <ObsidianFallback />
      )}
    </div>
  );
}
