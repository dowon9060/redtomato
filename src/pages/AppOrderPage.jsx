import { PageHero } from "../components/pageMotion.jsx";

const appOrderCopy = {
  eyebrow: "빨토 앱",
  title: "포장 주문은 빨토 앱에서",
  desc: "빨토 자체 앱에서 포장 주문을 할 수 있어요.",
  notes: [
    "배달 주문도 할 수 있게 준비하고 있어요.",
    "앱 출시도 준비하고 있어요.",
  ],
};

export default function AppOrderPage() {
  return (
    <main className="app-order-page">
      <PageHero
        eyebrow={appOrderCopy.eyebrow}
        title={appOrderCopy.title}
        desc={appOrderCopy.desc}
      />

      <section className="section app-order-section" aria-label="앱 주문 안내">
        <div className="container app-order-inner">
          <ul className="app-order-notes">
            {appOrderCopy.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>

          <video
            className="app-order-video"
            src="/videos/redtomato-pickup-order.mp4"
            controls
            playsInline
            preload="metadata"
            width={720}
            height={1816}
          >
            포장 주문 영상을 재생할 수 없어요.
          </video>
        </div>
      </section>
    </main>
  );
}
