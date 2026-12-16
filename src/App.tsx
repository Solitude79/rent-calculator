import { DailyRentCalculator } from './calculator/DailyRentCalculator';

function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-[24rem] -left-[18rem] size-[48rem] rounded-full bg-[radial-gradient(circle,rgba(28,100,80,0.5),transparent_68%)] blur-3xl" />
        <div className="absolute top-[28%] -right-[22rem] size-[46rem] rounded-full bg-[radial-gradient(circle,rgba(13,74,68,0.42),transparent_66%)] blur-3xl" />
      </div>
      <div
        aria-hidden="true"
        className="dr-grain pointer-events-none fixed inset-0 z-50"
      />
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-0.5 bg-[linear-gradient(90deg,transparent,#7e5f26_12%,#f0d79a_50%,#7e5f26_88%,transparent)] opacity-90"
      />

      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-16">
        <header className="mb-8 flex flex-col items-center gap-4 text-center md:mb-10">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}logo-icon.png`}
              alt=""
              width="180"
              height="235"
              className="h-12 w-auto md:h-14"
            />
            <div className="flex flex-col">
              <span className="mb-1 font-display text-sm tracking-[0.32em] text-gold-hi md:text-base">
                JULS APART
              </span>
              <span className="text-xs tracking-[0.32em] text-gold-hi md:text-[10px]">
                APARTAMENTS FOR DAILY RENT
              </span>
              <span className="font-display text-xs tracking-[0.32em] text-gold-hi md:text-[10px]">
                OSSETIA
              </span>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="h-px w-24 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
          />
          <h1 className="max-w-3xl font-display text-3xl leading-tight text-balance text-cream sm:text-4xl md:text-[44px]">
            Калькулятор <span className="dr-foil">посуточной аренды</span>{' '}
            квартир
          </h1>
        </header>

        <DailyRentCalculator />
      </main>
    </div>
  );
}

export default App;
