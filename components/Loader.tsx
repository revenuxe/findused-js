"use client";

import BrandLogo from "@/components/BrandLogo";


const Loader = () => {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <BrandLogo priority className="w-40 motion-safe:animate-pulse" />
          <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
        </div>
        <p className="text-sm text-muted-foreground animate-pulse">Loading...</p>
      </div>
    </div>
  );
};

export default Loader;
