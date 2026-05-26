import { SparklesCore } from "@/components/ui/sparkles";
import { MorphBlobs } from "@/components/ui/morph-blobs";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* layer 1 — morphing blobs */}
      <MorphBlobs />

      {/* layer 2 — sparkles */}
      <div className="w-full absolute inset-0">
        <SparklesCore
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>

      {/* layer 3 — text */}
      <div className="relative z-10 flex flex-col items-center">
        <h1
          className="text-6xl font-bold text-center text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Grind Log
        </h1>
        <p className="mt-4 text-lg text-neutral-300">
          Track your LeetCode progress
        </p>
      </div>
    </main>
  );
}
