import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import Lenis from "lenis";

const SITE = "https://www.rapyuta-robotics.com/";
const DEMO = "https://www.rapyuta-robotics.com/solutions-pa-amr-weight-inspection/";

const ADS = [
  {
    id: "ad1-wrong-size",
    head: "Mis-picks stop at the cart.",
    post: "A picker grabbed an L when the order said M. The PA-AMR flagged it at the scan, before it ever reached a box.",
    story: ["Order: one black tee, size M.", "She grabs an L instead.", "Beep. “Product code is incorrect.”", "Scan the M. The right tray lights up."],
    src: "0:27–0:30, 0:39–0:43, 0:49–0:53, 1:03–1:08",
    len: "19 s",
  },
  {
    id: "ad2-one-too-many",
    head: "Over-picks never leave the tote.",
    post: "Six pens ordered, seven dropped in. The weight-inspection PA-AMR weighs the tote and won’t close the order until the count is right.",
    story: ["Order: six ballpoint pens.", "Scan. Drop them in.", "Seven went in. It noticed.", "Take one out. Next unlocks."],
    src: "1:53–1:56, 2:04–2:07, 2:47–2:52, 2:57–3:01",
    len: "19 s",
  },
  {
    id: "ad3-ten-grams",
    head: "Counted to the gram.",
    post: "A 10 gram item, still detected by weight. Your pickers stop hand-counting, because the cart checks every pick.",
    story: ["This box weighs 10 grams.", "The tote still counts it.", "Scan, drop, done.", "Your pickers stop counting."],
    src: "3:20–3:23, 3:23–3:27, 3:30–3:34, 3:37–3:41",
    len: "18 s",
  },
];

function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-ink text-white text-[12px] sm:text-[13px] tracking-wide text-center py-1.5 px-3">
      Concept by Dhruv Paleja<span className="hidden sm:inline">,</span><span className="sm:hidden"> &middot;</span> not Rapyuta Robotics&rsquo; official site<span className="hidden sm:inline"> or ad account</span>
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-12 sm:top-14 z-40">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 flex items-center justify-between">
        <a href={SITE} className="flex items-center gap-3" aria-label="Rapyuta Robotics website">
          <img src="./img/rr-logo-white.svg" alt="Rapyuta Robotics" className="h-8 sm:h-9 w-auto" />
        </a>
        <nav className="flex items-center gap-2 sm:gap-6 text-[15px] text-white/80">
          <a href="#ads" className="hidden sm:inline hover:text-white">The ads</a>
          <a href="#try" className="hidden sm:inline hover:text-white">Weight check</a>
          <a href="#ads" className="rounded-full bg-red text-white px-5 py-2 text-[15px] font-medium hover:bg-[#c3141f]">Watch</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const lines = [["Mis-picks", "stop"], ["at", "the", "cart."]];
  let k = 0;
  return (
    <section className="relative isolate overflow-hidden bg-[#1a1a1a] text-white min-h-[100svh] flex flex-col">
      <video className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_50%] opacity-70" src="./videos/keyvisual.mp4" poster="./img/keyvisual.jpg" autoPlay muted loop playsInline aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,10,.92)_0%,rgba(10,10,10,.55)_55%,rgba(10,10,10,.1)_100%)]" />
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-10 flex-1 flex flex-col justify-end pb-14 sm:pb-20 pt-36">
        <p className="text-[15px] sm:text-[17px] text-white/70 mb-5">Rapyuta PA-AMR &middot; three LinkedIn video ads for US warehouse buyers</p>
        <h1 className="display relative text-[64px] leading-[0.9] sm:text-[120px] lg:text-[168px]">
          {lines.map((ws, li) => (
            <span key={li} className="block overflow-hidden pb-1">
              {ws.map((w) => {
                const i = k++;
                return (
                  <motion.span key={w + i} className="inline-block mr-[0.22em]"
                    initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }}
                    transition={{ delay: 0.15 + i * 0.09, duration: 0.8, ease: [0.2, 0.7, 0.1, 1] }}>{w}</motion.span>
                );
              })}
            </span>
          ))}
          {!reduce && (
            <motion.span aria-hidden="true" className="pointer-events-none absolute -left-4 top-0 bottom-0 w-[3px] bg-red shadow-[0_0_24px_6px_rgba(225,26,39,.55)]"
              initial={{ x: 0, opacity: 0 }} animate={{ x: ["0vw", "92vw"], opacity: [0, 1, 1, 0] }}
              transition={{ delay: 0.9, duration: 1.4, ease: "easeInOut" }} />
          )}
        </h1>
        <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,560px)_auto] lg:items-end lg:justify-between">
          <p className="text-[18px] sm:text-[21px] leading-[1.45] text-white/85">
            Your PA-AMR demo already proves the robot catches a wrong size, an extra pen and a 10 g item. I cut it into three finished
            4:5 ads with US captions in your type, ready to upload to Campaign Manager.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#ads" className="rounded-full bg-red px-7 py-3.5 text-[17px] font-medium hover:bg-[#c3141f]">Watch the three ads</a>
            <a href="#try" className="rounded-full border border-white/40 px-7 py-3.5 text-[17px] hover:border-white">Try the weight check</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AdVideo({ id, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.55 });
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (inView) v.play().catch(() => {}); else v.pause();
  }, [inView]);
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-mist">
      <video ref={ref} className="h-full w-full object-cover" src={`./videos/${id}.mp4`} poster={`./videos/${id}.jpg`} muted={muted} loop playsInline preload="metadata" aria-label={label} />
      <button onClick={() => { setMuted((m) => !m); ref.current?.play().catch(() => {}); }}
        className="absolute right-3 top-3 rounded-full bg-black/70 text-white text-[13px] px-3.5 py-1.5 backdrop-blur hover:bg-black">
        {muted ? "Tap for sound" : "Mute"}
      </button>
    </div>
  );
}

function Ads() {
  return (
    <section id="ads" className="bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-20 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end mb-12 sm:mb-16">
          <h2 className="display text-[48px] sm:text-[80px] leading-[0.92]">Three ads. One story each.</h2>
          <p className="text-[18px] leading-[1.55] text-coal max-w-[520px]">
            Every shot is from your weight-inspection demo. Each ad shows one mistake and the PA-AMR catching it, then ends on your logo
            and rapyuta-robotics.com. Feed size 1080&times;1350, captions burned in for silent autoplay, audio at &minus;16 LUFS.
          </p>
        </div>
        <div className="grid gap-14 md:grid-cols-3 md:gap-8">
          {ADS.map((a, i) => (
            <article key={a.id} className="flex flex-col">
              <AdVideo id={a.id} label={`Ad ${i + 1}: ${a.head}`} />
              <h3 className="display mt-6 text-[34px] leading-[0.95]">{a.head}</h3>
              <dl className="mt-5 space-y-4 text-[16px] leading-[1.5]">
                <div>
                  <dt className="text-steel text-[14px]">Post text</dt>
                  <dd className="mt-1">{a.post}</dd>
                </div>
                <div>
                  <dt className="text-steel text-[14px]">The four beats</dt>
                  <dd className="mt-1">
                    <ol className="space-y-1">
                      {a.story.map((s, j) => (
                        <li key={j} className="flex gap-2"><span className="text-red tabular-nums">{j + 1}</span><span>{s}</span></li>
                      ))}
                    </ol>
                  </dd>
                </div>
                <div>
                  <dt className="text-steel text-[14px]">Cut from the demo at</dt>
                  <dd className="mt-1 tabular-nums">{a.src} ({a.len} with end card)</dd>
                </div>
              </dl>
              <a href={`./videos/${a.id}.mp4`} download className="mt-6 self-start text-red font-medium hover:underline underline-offset-4">Download the MP4</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WeightCheck() {
  const ORDER = 6;
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const over = n > ORDER;
  const ready = n === ORDER;
  const reset = () => { setN(0); setDone(false); };
  return (
    <section id="try" className="bg-mist">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-20 sm:py-28 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-center">
        <div>
          <h2 className="display text-[48px] sm:text-[80px] leading-[0.92]">Try the weight check.</h2>
          <p className="mt-6 text-[18px] leading-[1.55] text-coal max-w-[520px]">
            The order is six ballpoint pens. Drop them into the tote. Go one over and watch the cart refuse to close the order,
            the way it does in your demo at 2:47.
          </p>
          <p className="mt-4 text-[15px] text-steel max-w-[520px]">A simplified stand-in for the screen, built for this page. The real one is in the <a className="text-red hover:underline" href={DEMO}>PA-AMR weight-inspection demo</a>.</p>
        </div>

        <div className="rounded-[22px] bg-white p-5 sm:p-7 shadow-[0_1px_0_#e0e0e0]">
          <div className="flex items-center justify-between text-[14px] text-steel">
            <span>Location A-04-1-1-01</span>
            <span className="tabular-nums">{Math.min(n, 99)} / {ORDER}</span>
          </div>
          <p className="mt-2 text-[22px] font-medium">Ballpoint pen &times; {ORDER}</p>

          <div className="relative mt-5 h-[210px] sm:h-[240px] rounded-[14px] border-2 border-ink bg-[#fafafa] overflow-hidden" aria-live="polite">
            {n === 0 && !done && <p className="absolute inset-0 grid place-items-center text-steel text-[15px]">Empty tote. Drop the first pen.</p>}
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap-reverse gap-2">
              <AnimatePresence>
                {Array.from({ length: n }).map((_, i) => (
                  <motion.span key={i} initial={{ y: -180, opacity: 0, rotate: -8 }} animate={{ y: 0, opacity: 1, rotate: (i % 3) * 4 - 4 }} exit={{ y: -60, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 26 }}
                    className={"block h-3 w-[46%] sm:w-[30%] rounded-full " + (i >= ORDER ? "bg-red" : "bg-ink")} />
                ))}
              </AnimatePresence>
            </div>
            <AnimatePresence>
              {over && (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-3 rounded-[10px] bg-white shadow-xl flex overflow-hidden">
                  <div className="w-[34%] bg-red grid place-items-center text-white text-[44px] font-bold" aria-hidden="true">!</div>
                  <div className="flex-1 p-4 sm:p-5 flex flex-col justify-center">
                    <p className="font-semibold text-[18px] leading-tight">More products than ordered</p>
                    <p className="mt-2 text-[15px] text-coal">Detected {n - ORDER} excess item{n - ORDER > 1 ? "s" : ""}. Remove {n - ORDER > 1 ? "them" : "it"} from the tote.</p>
                    <p className="mt-2 text-[13px] text-steel">This warning can&rsquo;t be dismissed.</p>
                  </div>
                </motion.div>
              )}
              {done && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-3 rounded-[10px] bg-ink text-white grid place-items-center text-center p-4">
                  <div>
                    <p className="display text-[40px] leading-none">Picking complete.</p>
                    <p className="mt-2 text-white/70 text-[15px]">Six pens, counted by weight. Move on to the next location.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            <button disabled={done} onClick={() => setN((x) => x + 1)} className="rounded-full bg-ink text-white py-3.5 text-[14px] sm:text-[16px] font-medium disabled:opacity-30 hover:bg-coal">Drop a pen</button>
            <button disabled={n === 0 || done} onClick={() => setN((x) => x - 1)} className="rounded-full border border-ink py-3.5 text-[14px] sm:text-[16px] font-medium disabled:opacity-30">Take one out</button>
            {done ? (
              <button onClick={reset} className="rounded-full border border-ink py-3.5 text-[16px] font-medium">Start over</button>
            ) : (
              <button disabled={!ready} onClick={() => setDone(true)} className="rounded-full bg-red text-white py-3.5 text-[14px] sm:text-[16px] font-medium disabled:bg-line disabled:text-steel">Next</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUS() {
  const rows = [
    ["Your US push is real now.", "Numina Group is your first US systems integrator for the ASRS, and Hypertherm became your first US PA-AMR customer in April 2024. US buyers will look you up next."],
    ["The proof already exists.", "Your weight-inspection demo shows three catches a 3PL ops lead cares about. It just runs 4 minutes, landscape, with English subtitles about 8 px tall on a phone."],
    ["Feeds play silent.", "So each ad carries the story in big captions and lands on one line and your URL inside 19 seconds."],
  ];
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-20 sm:py-28 grid gap-12 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div>
          <h2 className="display text-[48px] sm:text-[72px] leading-[0.92]">Why these, for the US.</h2>
          <img src="./img/demo_49.jpg" alt="Frame from Rapyuta's PA-AMR demo: the cart warns that the product code is incorrect." className="mt-8 w-full rounded-[18px]" loading="lazy" />
        </div>
        <dl className="divide-y divide-line border-y border-line self-start">
          {rows.map(([t, d]) => (
            <div key={t} className="py-7 grid gap-2 sm:grid-cols-[220px_1fr] sm:gap-8">
              <dt className="text-[20px] font-semibold leading-snug">{t}</dt>
              <dd className="text-[17px] leading-[1.6] text-coal">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Who() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-20 sm:py-24 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="display text-[48px] sm:text-[80px] leading-[0.92] max-w-[900px]">Want the next ten?</h2>
          <p className="mt-6 text-[18px] leading-[1.6] text-white/80 max-w-[640px]">
            I&rsquo;m Dhruv Paleja: web developer for 5 years, video editor for 2, and I run paid ads. I can turn the rest of your demos
            (ASRS, AFL, PA-AMR XL) into a monthly batch of US ads and test which catch lands best.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="https://dhruvpaleja.vercel.app" className="rounded-full bg-red px-7 py-3.5 text-[17px] font-medium hover:bg-[#c3141f]">See Dhruv&rsquo;s work</a>
          <a href="https://x.com/dhruvpaleja_19" className="rounded-full border border-white/40 px-7 py-3.5 text-[17px] hover:border-white">X @dhruvpaleja_19</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white/55 border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-8 text-[13px] leading-[1.6]">
        Unofficial concept by Dhruv Paleja. Not made by, endorsed by, or affiliated with Rapyuta Robotics Co., Ltd. All footage, the logo
        and product names belong to Rapyuta Robotics and are used here only to show the idea. Nothing on this page sells anything or collects data.
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.12 });
    let id; const raf = (t) => { l.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  return (
    <>
      <Strip />
      <div className="pt-7">
        <Header />
        <Hero />
        <Ads />
        <WeightCheck />
        <WhyUS />
        <Who />
        <Footer />
      </div>
    </>
  );
}
