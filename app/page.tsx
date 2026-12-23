
export default function Home() {
  return <>

<header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 font-(family-name:--font-satoshi) sm:px-6 sm:pt-5">
  <div className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full px-2 py-2 transition-all duration-500 lg:grid lg:grid-cols-[1fr_auto_1fr] bg-transparent">

    <button
      type="button"
      className="group relative grid size-12 place-items-center rounded-full bg-black/50 text-white ring-1 ring-white/15 backdrop-blur-md transition-all duration-300 active:scale-95 lg:hidden"
      aria-label="Open menu"
    >
      <span aria-hidden="true" className="menu-ripple"></span>
      <span aria-hidden="true" className="menu-ripple [animation-delay:1.2s]"></span>
      <img src="/icon.png" alt="" aria-hidden="true" width="28" height="28" className="size-7 transition-transform duration-500 group-hover:-rotate-12 group-active:-rotate-12" />
    </button>

    <a aria-label="Nexlevr home" className="hidden justify-self-start pl-3 lg:block" href="/">
      <img src="/nexlevr-mark.avif" alt="Nexlevr" width="809" height="597" className="h-11 w-auto" />
    </a>

    <nav className="hidden items-center gap-2 rounded-full bg-white/[0.05] p-1 ring-1 ring-white/10 backdrop-blur-xl lg:flex">
      <a href="/" className="rounded-full px-10 py-3 text-[18px] leading-6 font-medium bg-white text-black">Nexus</a>
      <a href="/proof" className="rounded-full px-5 py-2 text-[17px] leading-6 font-medium text-white/65 hover:bg-white/10 hover:text-white">Proof</a>
      <a href="/tasks" className="rounded-full px-5 py-2 text-[17px] leading-6 font-medium text-white/65 hover:bg-white/10 hover:text-white">Tasks</a>
      <a href="/rules" className="rounded-full px-5 py-2 text-[17px] leading-6 font-medium text-white/65 hover:bg-white/10 hover:text-white">Internship</a>
    </nav>

    <a aria-label="Nexlevr home" className="pr-3 lg:hidden" href="/">
      <img src="/nexlevr-mark.avif" alt="Nexlevr" width="809" height="597" className="h-9 w-auto" />
    </a>

    <div className="flex items-center gap-2 justify-self-end">
      <button
        type="button"
        aria-label="Switch to light mode"
        aria-pressed="false"
        className="theme-toggle grid size-12 place-items-center rounded-full bg-white/[0.06] text-white ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-white/[0.12]"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="size-5">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l-1.4 1.4M17.7 6.3l-1.4-1.4"></path>
        </svg>
      </button>

      <a href="https://cal.com/janeesh" target="_blank" rel="noopener noreferrer" aria-label="Schedule a call with Nexlevr" className="group hidden items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-[17px] leading-6 font-bold text-black transition-colors hover:bg-[#e8e4dc] lg:inline-flex">
        Call
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0a0a0a] text-white">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-45" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6"></path>
          </svg>
        </span>
      </a>
    </div>
  </div>
</header>

    <main className="min-h-screen bg-[#080808] text-white">

      {/* HERO VIDEO SECTION */}
      <section className="relative isolate flex h-[calc(100svh/1.1)] min-h-[820px] max-sm:h-auto max-sm:min-h-0 max-sm:pt-28 max-sm:pb-8 flex-col justify-center overflow-hidden px-4 pt-50 pb-14 sm:px-8 sm:pt-[70px] sm:pb-12">

        {/* Background effects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute top-[30%] left-1/2 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(210,52,52,0.22),transparent)] blur-3xl" />

          <div className="absolute inset-0 bg-[radial-gradient(rgb(9, 9, 9)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000,transparent)]" />
        </div>

        {/* Video wrapper */}
       <div className="relative mx-auto w-full max-w-[1100px]">

          {/* Decorative corners */}
          <div className="pointer-events-none absolute -inset-2.5 z-20 sm:-inset-3.5">

            <span className="absolute size-6 border-[#ff5a4e]/70 sm:size-8 top-0 left-0 border-t border-l rounded-tl-[14px]" />

            <span className="absolute size-6 border-[#ff5a4e]/70 sm:size-8 top-0 right-0 border-t border-r rounded-tr-[14px]" />

            <span className="absolute size-6 border-[#ff5a4e]/70 sm:size-8 bottom-0 left-0 border-b border-l rounded-bl-[14px]" />

            <span className="absolute size-6 border-[#ff5a4e]/70 sm:size-8 bottom-0 right-0 border-b border-r rounded-br-[14px]" />

          </div>

          {/* Video */}
          <div className="relative aspect-video overflow-hidden bg-black shadow-[0_40px_120px_-40px_rgba(210,52,52,0.55)] ring-1 ring-white/10 rounded-[28px]">

            <video
              src="/hero.mp4"
              poster="/hero-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-label="The Unfair Advantage"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Video overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(9, 9, 9))]"
            />

          </div>
        </div>

        {/* Bottom labels */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-2 max-sm:hidden sm:px-8 sm:pb-3">

          <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-2 text-center font-mono text-[10px] font-semibold tracking-[0.24em] text-white/75 uppercase md:flex-row md:items-end md:justify-between md:text-left md:text-[10.5px] md:tracking-[0.28em]">

            <span>Products · Brands · Learning</span>

            <span>Remote-first · Worldwide</span>

          </div>
        </div>
      </section>

      {/* WHAT WE DO SECTION */}
      <section className="relative overflow-hidden px-5 pt-12 pb-28 sm:px-8 md:py-40">

        {/* Background glow */}
        <div className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(210,52,52,0.13),transparent_70%)]" />

        <div className="relative mx-auto max-w-[1240px]">

          <div className="flex items-center gap-4">

            <span className="h-px w-12 bg-[#D23434]" />

            <p className="font-mono text-[12px] tracking-[0.32em] text-white/55 uppercase">
              What we do
            </p>

          </div>

         
<h2 className="mt-8 max-w-[1100px] text-[clamp(42px,6.6vw,104px)] leading-[1.08] font-bold tracking-[-0.04em] text-[#F5F5F5]">
  <span className="-my-[0.22em] inline-block overflow-hidden py-[0.22em] align-bottom">
    <span className="-mb-[0.2em] inline-block pr-[0.08em] pb-[0.2em]" style={{ transform: "none" }}>We</span>
  </span>{" "}
  <span className="-my-[0.22em] inline-block overflow-hidden py-[0.22em] align-bottom">
    <span className="-mb-[0.2em] inline-block pr-[0.08em] pb-[0.2em]" style={{ transform: "none" }}>turn</span>
  </span>{" "}
  <span className="-my-[0.22em] inline-block overflow-hidden py-[0.22em] align-bottom">
    <span className="-mb-[0.2em] inline-block pr-[0.08em] pb-[0.2em]" style={{ transform: "none" }}>AI</span>
  </span>{" "}
  <span className="-my-[0.22em] inline-block overflow-hidden py-[0.22em] align-bottom">
    <span className="-mb-[0.2em] inline-block pr-[0.08em] pb-[0.2em]" style={{ transform: "none" }}>into</span>
  </span>{" "}
  <span className="-mt-[0.1em] block">
    <span className="-my-[0.22em] inline-block overflow-hidden py-[0.22em] align-bottom">
      <span className="-mb-[0.2em] inline-block pr-[0.08em] pb-[0.2em] font-(family-name:--font-landing-serif) text-[1.06em] font-normal tracking-[-0.015em] italic landing-red-text" style={{ transform: "none" }}>business</span>
    </span>{" "}
    <span className="-my-[0.22em] inline-block overflow-hidden py-[0.22em] align-bottom">
      <span className="-mb-[0.2em] inline-block pr-[0.08em] pb-[0.2em] font-(family-name:--font-landing-serif) text-[1.06em] font-normal tracking-[-0.015em] italic landing-red-text" style={{ transform: "none" }}>advantage.</span>
    </span>
  </span>
</h2>


          <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div className="hidden lg:block">
              <p className="max-w-[260px] font-mono text-[12px] leading-[1.8] tracking-[0.12em] text-white/35 uppercase">
                Strategy, design and engineering under one roof.
              </p>
            </div>

            
<p className="text-[clamp(22px,2.3vw,32px)] leading-[1.38] font-medium tracking-[-0.015em] text-[#F5F5F5]">
  <span className="inline-block">We</span>{" "}
  <span className="inline-block">build</span>{" "}
  <span className="inline-block">intelligent</span>{" "}
  <span className="inline-block">products,</span>{" "}
  <span className="inline-block">automate</span>{" "}
  <span className="inline-block">complex</span>{" "}
  <span className="inline-block">operations,</span>{" "}
  <span className="inline-block">and</span>{" "}
  <span className="inline-block">engineer</span>{" "}
  <span className="inline-block">AI-powered</span>{" "}
  <span className="inline-block">systems</span>{" "}
  <span className="inline-block">that</span>{" "}
  <span className="inline-block">help</span>{" "}
  <span className="inline-block">ambitious</span>{" "}
  <span className="inline-block">businesses</span>{" "}
  <span className="inline-block">unlock</span>{" "}
  <span className="inline-block landing-red-text">efficiency,</span>{" "}
  <span className="inline-block">accelerate</span>{" "}
  <span className="inline-block landing-red-text">growth,</span>{" "}
  <span className="inline-block">and</span>{" "}
  <span className="inline-block">stay</span>{" "}
  <span className="inline-block landing-red-text">ahead.</span>
</p>


          </div>
        </div>
      </section>

    </main>
    </>

}
