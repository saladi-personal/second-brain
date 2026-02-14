import { SecondBrainDashboard } from "@/components/SecondBrainDashboard";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 font-sans sm:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <SecondBrainDashboard />
      </div>
    </div>
  );
}
