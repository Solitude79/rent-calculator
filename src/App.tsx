import { DailyRentCalculator } from './calculator/DailyRentCalculator';

const highlights = [
  {
    label: 'Цена и загрузка',
    href: '#basic',
    tileClass: 'bg-sage',
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="12" height="8" rx="2" />
        <circle cx="8" cy="8" r="1.8" />
        <path d="M4.3 5.8v4.4M11.7 5.8v4.4" />
      </svg>
    ),
  },
  {
    label: 'Каналы и комиссии',
    href: '#channels',
    tileClass: 'bg-honey',
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="4" cy="8" r="1.5" />
        <circle cx="12" cy="4" r="1.5" />
        <circle cx="12" cy="12" r="1.5" />
        <path d="m5.4 7.2 5.2-2.5M5.4 8.8l5.2 2.5" />
      </svg>
    ),
  },
  {
    label: 'Налоги',
    href: '#taxes',
    tileClass: 'bg-terracotta',
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 2.5h5.5L12 5v8.5H4z" />
        <path d="M9.5 2.5V5H12M6 8h4M6 10.5h3" />
      </svg>
    ),
  },
  {
    label: 'Высокий сезон',
    href: '#high-season',
    tileClass: 'bg-sky',
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="8" cy="8" r="2.6" />
        <path d="M8 1.8v1.5M8 12.7v1.5M1.8 8h1.5M12.7 8h1.5M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M12.4 3.6l-1.1 1.1M4.7 11.3l-1.1 1.1" />
      </svg>
    ),
  },
];

function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-16">
        <header className="mb-8 grid gap-6 md:mb-10 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col items-start">
            <img
              src={`${import.meta.env.BASE_URL}icons/juls-apart-logo-color.svg`}
              alt="juls apart."
              width="1090"
              height="228"
              className="h-9 w-auto sm:h-10"
            />
            <h1 className="mt-4 max-w-3xl font-display text-3xl leading-tight font-medium text-balance text-forest sm:text-4xl md:text-[44px]">
              Калькулятор посуточной аренды квартир
            </h1>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-forest-muted">
              Чистый доход от посуточной аренды — с каналами, налогами и
              сезоном.
            </p>
          </div>

          <nav aria-label="Разделы калькулятора" className="hidden lg:block">
            <ul className="grid grid-cols-2 gap-3 rounded-3xl border border-forest/10 bg-paper p-5 shadow-[0_10px_30px_rgba(53,83,68,0.07)]">
              {highlights.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group relative flex min-h-[112px] items-center gap-4 rounded-2xl border border-forest/10 bg-ivory/60 p-4 pr-11 transition-colors duration-200 hover:border-forest/25 hover:bg-ivory"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-forest transition-transform duration-200 group-hover:scale-[1.04] ${item.tileClass}`}
                    >
                      {item.icon}
                    </span>
                    <span className="text-[17px] leading-snug font-semibold text-forest">
                      {item.label}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="absolute top-4 right-4 size-5 text-forest-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-forest"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <DailyRentCalculator />
      </main>
    </div>
  );
}

export default App;
