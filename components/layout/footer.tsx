"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg font-bold">A3K Security</span>
          </div>
          <p className="text-center text-sm text-muted-foreground md:text-left">
            Your trusted partner in security and protection.
          </p>
          <p className="text-sm text-muted-foreground">
            &copy; {year} A3K Security. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
