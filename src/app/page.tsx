import { Header } from "@/components/Header";
import BranchMap from "@/components/map/BranchMap";
import { QuickLinksPanel } from "@/components/links/LinksPanel";

export default function Home() {
  return (
    <main className="landing">
      <section className="map-panel" aria-label="نقشه شعب مجموعه">
        <BranchMap
          title="شعب مجموعه بعثت"
          locationLabel="مشهد، استان خراسان رضوی"
        />
      </section>

      <section className="links-panel">
        <Header />

        <QuickLinksPanel />
      </section>
    </main>
  );
}
