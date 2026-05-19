import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loading…",
};

export default function Loading() {
  return (
    <div className="container-wide min-h-[60vh] flex items-center justify-center">
      <div className="flex items-center gap-3">
        <span className="inline-block h-2 w-2 rounded-full bg-brand animate-pulse-slow" />
        <span className="inline-block h-2 w-2 rounded-full bg-brand animate-pulse-slow [animation-delay:0.2s]" />
        <span className="inline-block h-2 w-2 rounded-full bg-brand animate-pulse-slow [animation-delay:0.4s]" />
      </div>
    </div>
  );
}
