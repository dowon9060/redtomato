const appOrderCopy = {
  soon: "COMING SOON",
  title: "맛있는 한 판, 더 가까워진 빨간토마토피자",
  lead: "이제 빨간토마토피자를 공식 앱으로 만나보세요.",
  benefit:
    "좋아하는 피자를 더욱 간편하게 주문하고, 빨간토마토피자만의 특별한 혜택까지 만나보세요.",
  rhythm: "맛은 그대로, 주문은 더 편리하게, 혜택은 더 풍성하게.",
  closing: "빨간토마토피자 공식 앱이 곧 찾아갑니다.",
  featuresTitle: "앱에서 이렇게 만나요",
  features: [
    {
      title: "포장·배달 주문",
      desc: "원하는 메뉴를 고르고 포장으로 주문해요. 배달 주문은 이어서 열 수 있게 준비하고 있어요.",
    },
    {
      title: "앱에서만 받는 혜택",
      desc: "회원 할인과 프로모션으로 주문해요.",
    },
    {
      title: "주문할수록 쌓이는 혜택",
      desc: "단골 손님을 위한 회원 혜택과 이벤트를 준비해요.",
    },
    {
      title: "가까운 매장",
      desc: "영업시간과 메뉴를 앱에서 확인한 뒤 주문해요.",
    },
    {
      title: "빨토 소식",
      desc: "새 메뉴와 시즌 소식은 앱에서 먼저 봐요.",
    },
  ],
  franchiseTitle: "가맹점에도 도움이 돼요",
  franchise:
    "자체 앱으로도 주문을 받아요. 배달 앱만 쓰지 않아도 되고, 손님은 혜택을 더 받아요.",
  videoLabel: "포장 주문 화면",
};

export default function AppOrderPage() {
  return (
    <main className="app-order-page">
      <section className="app-order-hero" aria-labelledby="app-order-title">
        <div className="container app-order-hero-grid">
          <div className="app-order-copy">
            <p className="app-order-soon">{appOrderCopy.soon}</p>
            <h1 id="app-order-title">{appOrderCopy.title}</h1>
            <p className="app-order-lead">{appOrderCopy.lead}</p>
            <p>{appOrderCopy.benefit}</p>
            <p className="app-order-rhythm">{appOrderCopy.rhythm}</p>
            <p className="app-order-closing">{appOrderCopy.closing}</p>
          </div>

          <figure className="app-order-figure">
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
            <figcaption>{appOrderCopy.videoLabel}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section app-order-section" aria-labelledby="app-order-features-title">
        <div className="container app-order-features">
          <h2 id="app-order-features-title">{appOrderCopy.featuresTitle}</h2>
          <ul>
            {appOrderCopy.features.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </li>
            ))}
          </ul>

          <aside className="app-order-franchise">
            <h2>{appOrderCopy.franchiseTitle}</h2>
            <p>{appOrderCopy.franchise}</p>
          </aside>
        </div>
      </section>
    </main>
  );
}
