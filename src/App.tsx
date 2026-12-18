import { DailyRentCalculator } from './calculator/DailyRentCalculator';

function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-16">
        <header className="mb-8 flex flex-col items-start gap-4 text-left md:mb-10">
          <img
            src={`${import.meta.env.BASE_URL}icons/juls-apart-logo-color.svg`}
            alt="juls apart."
            width="1090"
            height="228"
            className="h-9 w-auto sm:h-10"
          />
          <h1 className="max-w-3xl font-display text-3xl leading-tight font-medium text-balance text-forest sm:text-4xl md:text-[44px]">
            Калькулятор посуточной аренды квартир
          </h1>
        </header>

        <DailyRentCalculator />
      </main>
    </div>
  );
}

export default App;
