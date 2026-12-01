import type { ReactNode } from "react";

import defaultAuthImage from "@/assets/images/auth-wood.png";
interface AuthAside {
  title: string;
  text: string;
  image?: string;
}

interface AuthLayoutProps {
  heading: string;
  subheading: string;
  aside: AuthAside;
  children: ReactNode;
}

export default function AuthLayout({ heading, subheading, aside, children }: AuthLayoutProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:py-12">
      <div className="grid overflow-hidden rounded-card border border-border bg-surface shadow-card lg:grid-cols-2">
        <div className="p-6 md:p-10">
          <h1 className="text-3xl text-primary">{heading}</h1>
          <p className="mt-2 mb-8 text-muted">{subheading}</p>
          {children}
        </div>

        {/* Decorative panel: hidden on mobile, so its image is never downloaded there */}
        <aside className="relative hidden bg-primary-dark lg:block">
          <img
            src={aside.image ?? defaultAuthImage}
            alt=""
            width={1000}
            height={1250}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-dark/70" />
          <div className="relative flex h-full flex-col justify-end p-10 text-surface">
            <h2 className="text-2xl">{aside.title}</h2>
            <p className="mt-2 text-lg">{aside.text}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
