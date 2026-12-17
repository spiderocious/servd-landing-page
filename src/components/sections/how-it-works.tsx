/* eslint-disable @next/next/no-img-element -- small decorative SVGs inside CSS-animated scenes */
const dish = { soup: "/illustrations/dish-soup.svg", puff: "/illustrations/dish-puffpuff.svg", zobo: "/illustrations/dish-zobo.svg" };

function Dish({ src }: { src: string }) {
  return <img src={src} alt="" width={40} height={40} className="block size-10" />;
}

function Done() {
  return (
    <svg className="ok" width="20" height="20" viewBox="0 0 20 20" aria-hidden>
      <circle cx="10" cy="10" r="9" fill="#ff5a1f" stroke="#fff" strokeWidth="2" />
      <path d="M6.5 10.2l2.3 2.3 4.6-4.8" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cursor() {
  return (
    <div className="cur">
      <svg className="arw" width="24" height="24" viewBox="0 0 24 24" aria-hidden>
        <path d="M4 2l15.5 11.2-7.3 1.1L8.6 21z" fill="#14171f" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <svg className="hnd" width="26" height="26" viewBox="0 0 24 24" aria-hidden>
        <path
          d="M6 15V4a2 2 0 0 1 4 0v5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82z"
          fill="#fff"
          stroke="#14171f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M10 9v3M14 10v2M18 11v1.5" fill="none" stroke="#14171f" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const backdrops = {
  scan: <path d="M-40 300a225 240 0 0 1 450 0z" fill="#b4c4ee" />,
  pay: <path d="M-20 0a205 190 0 0 0 410 0z" fill="#b4c4ee" />,
  cook: (
    <>
      <path d="M-110 150a147 150 0 0 1 294 0z" fill="#b4c4ee" />
      <path d="M186 0a147 150 0 0 0 294 0z" fill="#cbd6f3" />
      <path d="M186 300a147 150 0 0 1 294 0z" fill="#b4c4ee" />
    </>
  ),
};

const steps = [
  {
    title: "1. Scan",
    body: "Each table has its own code, so every order knows where to go.",
    label: "A guest scans the code on Table 6 and the menu opens",
    backdrop: backdrops.scan,
    scene: (
      <div className="sc s1">
        <div className="pn" aria-hidden>
          <img className="sq" src="/illustrations/qr-code-108.svg" alt="" width={108} height={108} style={{ margin: "-4.7px 0 0 -4.7px" }} />
          <div className="hd h1">
            <b>Peppersoup Villa</b>
            <span>Table 6</span>
          </div>
          <div className="dr r1" style={{ top: 84 }}>
            <Dish src={dish.soup} />
            <span>Pepper soup</span>
            <span className="pr">₦6,500</span>
          </div>
          <div className="dr r2" style={{ top: 142 }}>
            <Dish src={dish.puff} />
            <span>Puff-puff</span>
            <span className="pr">₦2,000</span>
          </div>
          <div className="dr r3" style={{ top: 200 }}>
            <Dish src={dish.zobo} />
            <span>Chilled zobo</span>
            <span className="pr">₦1,500</span>
          </div>
          <div className="go r4">View order</div>
        </div>
        <svg className="vf" aria-hidden width="128" height="128" viewBox="0 0 128 128" fill="none" stroke="#ff5a1f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 32V17A14 14 0 0 1 17 3h15M96 3h15a14 14 0 0 1 14 14v15M125 96v15a14 14 0 0 1-14 14H96M32 125H17a14 14 0 0 1-14-14V96" />
        </svg>
      </div>
    ),
  },
  {
    title: "2. Order and pay",
    body: "Guests pick dishes and extras, then pay by card or transfer.",
    label: "A guest checks the bill for Table 6 and pays ₦18,000",
    backdrop: backdrops.pay,
    scene: (
      <div className="sc s2">
        <div className="pn" aria-hidden>
          <div className="av">
            <Dish src={dish.soup} />
            <Done />
          </div>
          <div className="a2">
            <Dish src={dish.zobo} />
          </div>
          <span className="pl">4 items</span>
          <div className="hd h1">
            <b>Your order</b>
            <span>Table 6</span>
          </div>
          <div className="hd h2">
            <b>₦18,000 paid</b>
            <span>Table 6, just now</span>
          </div>
          <div className="ln r1" style={{ top: 90 }}>
            <span>2 Catfish pepper soup</span>
            <span>₦13,000</span>
          </div>
          <div className="ln r2" style={{ top: 122 }}>
            <span>2 Chilled zobo</span>
            <span>₦3,000</span>
          </div>
          <div className="ln r3 mu" style={{ top: 154 }}>
            <span>VAT and service</span>
            <span>₦2,000</span>
          </div>
          <div className="ln r3 tt" style={{ top: 198 }}>
            <span>Total</span>
            <span>₦18,000</span>
          </div>
          <div className="go r4">Pay ₦18,000</div>
        </div>
        <Cursor />
      </div>
    ),
  },
  {
    title: "3. Cook",
    body: "The ticket appears instantly, and the waiter sees when it’s ready.",
    label: "The kitchen opens the order for Table 6, cooks it and marks it ready",
    backdrop: backdrops.cook,
    scene: (
      <div className="sc s3">
        <div className="pn" aria-hidden>
          <div className="av">
            <i>6</i>
            <Done />
          </div>
          <span className="pl">New order</span>
          <div className="hd h1">
            <b>Table 6</b>
            <span>Paid just now</span>
          </div>
          <div className="hd h2">
            <b>Table 6 is ready</b>
            <span>Tunde is on his way</span>
          </div>
          <div className="ln r1" style={{ top: 90 }}>
            <span>
              <b>2</b>Catfish pepper soup
            </span>
            <span />
          </div>
          <div className="ln r2" style={{ top: 122 }}>
            <span>
              <b>2</b>Chilled zobo
            </span>
            <span />
          </div>
          <div className="ln r3 tt" style={{ top: 172 }}>
            <span>Cooking</span>
            <span>15 min</span>
          </div>
          <div className="br r3">
            <div />
          </div>
          <div className="go r4">Mark as ready</div>
        </div>
        <Cursor />
      </div>
    ),
  },
];

/** Three cards, each a short looping scene of one step. */
export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="hw container-page section-gap">
      <h2 id="how-title" className="reveal text-section max-w-[620px]">
        From the table to the kitchen in three steps
      </h2>
      <ol className="mt-[clamp(28px,4vw,48px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-6 gap-y-11 max-[699px]:gap-9 min-[700px]:max-[999px]:grid-cols-1 min-[700px]:max-[999px]:gap-6 min-[1000px]:grid-cols-3">
        {steps.map((s) => (
          <li
            key={s.title}
            className="reveal lift flex min-w-0 flex-col gap-5 min-[700px]:max-[999px]:flex-row min-[700px]:max-[999px]:items-center min-[700px]:max-[999px]:gap-9"
          >
            <div className="relative flex h-[300px] items-end justify-center overflow-hidden rounded-3xl bg-brand-mist min-[700px]:max-[999px]:flex-[0_0_52%]">
              <svg aria-hidden viewBox="0 0 370 300" preserveAspectRatio="xMidYMid slice" fill="none" className="absolute inset-0 size-full">
                {s.backdrop}
              </svg>
              <div role="img" aria-label={s.label} className="absolute inset-0">
                {s.scene}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-[21px] font-medium tracking-[-0.02em]">{s.title}</h3>
              <p className="text-[16px] leading-normal text-pretty text-ink-2">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
