import { Header } from "@/components/Header";
import BranchMap from "@/components/map/BranchMap";
import { LinksPanel } from "@/components/links/LinksPanel";

export default function Home() {
  return (
    <main className="grid min-h-svh grid-cols-1 min-[761px]:grid-cols-2">
      <section className="map-panel" aria-label="نقشه شعب مجموعه">
        <BranchMap
          title="شعب مجموعه بعثت"
          locationLabel="مشهد، استان خراسان رضوی"
        />
      </section>

      <section className="flex min-w-0 flex-col px-[clamp(24px,4.3vw,80px)] pt-[42px] pb-[32px]">
        <Header />
        <LinksPanel />
      </section>
    </main>
  );
}
