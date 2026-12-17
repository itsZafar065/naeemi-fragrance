export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 py-16">
      <div className="w-10 h-10 rounded-full border-2 border-[#b88e38]/25 border-t-[#b88e38] animate-spin" />
      <p className="text-xs font-royal uppercase tracking-[0.22em] text-[#8c671d]">
        Loading Naeemi Fragrance...
      </p>
    </div>
  );
}
