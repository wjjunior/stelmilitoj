import { QueryProvider } from "@/app/providers";
import { DashboardPage } from "@/pages/dashboard";

function App() {
  return (
    <QueryProvider>
      <div className="min-h-screen bg-slate-950">
        <DashboardPage />
      </div>
    </QueryProvider>
  );
}

export default App;
