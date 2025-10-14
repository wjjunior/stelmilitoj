import { QueryProvider } from "@/app/providers";
import { DashboardPage } from "@/pages/dashboard";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <QueryProvider>
        <div className="min-h-screen bg-slate-950">
          <DashboardPage />
        </div>
      </QueryProvider>
    </BrowserRouter>
  );
}

export default App;
