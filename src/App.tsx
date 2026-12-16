import { DailyRentCalculator } from './calculator/DailyRentCalculator';

function App() {
  return (
    <main className="container mx-auto max-w-5xl px-4 py-10 md:py-14">
      <h1 className="mb-4 text-3xl leading-tight font-bold tracking-tight md:text-5xl">
        Калькулятор посуточной аренды квартир
      </h1>
      <DailyRentCalculator />
    </main>
  );
}

export default App;
