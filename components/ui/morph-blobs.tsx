export function MorphBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* purple blob */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "15%",
          width: "45vw",
          height: "45vw",
          maxWidth: 600,
          maxHeight: 600,
          background: "radial-gradient(circle at 40% 40%, #a855f7 0%, #7c3aed 50%, transparent 80%)",
          opacity: 0.25,
          filter: "blur(60px)",
          animation: "morph1 14s ease-in-out infinite",
        }}
      />
      {/* cyan blob */}
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "12%",
          width: "40vw",
          height: "40vw",
          maxWidth: 520,
          maxHeight: 520,
          background: "radial-gradient(circle at 60% 60%, #06b6d4 0%, #0284c7 50%, transparent 80%)",
          opacity: 0.22,
          filter: "blur(60px)",
          animation: "morph2 18s ease-in-out infinite",
        }}
      />
      {/* pink accent blob */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "30vw",
          height: "30vw",
          maxWidth: 380,
          maxHeight: 380,
          background: "radial-gradient(circle at 50% 50%, #ec4899 0%, #db2777 50%, transparent 80%)",
          opacity: 0.12,
          filter: "blur(70px)",
          animation: "morph3 22s ease-in-out infinite",
        }}
      />
    </div>
  );
}
