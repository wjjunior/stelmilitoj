import { PlanetsTable } from "../../../features/planets-table";
import { Header, Footer } from "../../../shared/ui/components";

export const DashboardPage = () => {
  return (
    <div>
      <Header />

      <main className="min-h-screen py-12">
        <div className="sw-container">
          <PlanetsTable />
        </div>
      </main>

      <Footer />
    </div>
  );
};
