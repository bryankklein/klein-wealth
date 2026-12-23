"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  calculators,
  money,
  type Calculator,
  type CalculatorResult,
} from "@/lib/calculators";

export function Calculators() {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  function choose(index: number) {
    setActive(index);
    // On phones the calculator sits below the list, so bring it into view.
    if (window.matchMedia("(max-width: 767px)").matches) {
      panelRef.current?.scrollIntoView({ block: "start" });
    }
  }

  return (
    <div className="grid gap-7 border-t border-gold md:grid-cols-[0.82fr_1.18fr] md:gap-11">
      <ul aria-label="Choose a financial calculator">
        {calculators.map((calculator, index) => (
          <li key={calculator.title}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => choose(index)}
              className="flex w-full items-center justify-between gap-3 border-b border-border py-4 pr-2 text-left font-serif text-xl leading-snug text-ink transition-colors hover:text-accent aria-pressed:border-gold aria-pressed:text-accent aria-pressed:shadow-[0_1px_0_var(--gold)]"
            >
              {calculator.title}
              <span aria-hidden="true" className="font-sans text-slate">
                ›
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div ref={panelRef} className="scroll-mt-24 self-start bg-ivory p-5 sm:p-8 md:mt-5">
        {/* The key gives each calculator a fresh form with its own defaults. */}
        <CalculatorPanel key={active} calculator={calculators[active]} />
      </div>
    </div>
  );
}

function run(calculator: Calculator, inputs: number[]) {
  try {
    return { result: calculator.calculate(inputs), error: null };
  } catch (e) {
    return { result: null, error: (e as Error).message };
  }
}

function CalculatorPanel({ calculator }: { calculator: Calculator }) {
  const defaults = calculator.fields.map((field) => String(field.value));
  const [values, setValues] = useState(defaults);
  const [calculated, setCalculated] = useState(defaults);

  const outcome = run(calculator, calculated.map(Number));
  const isStale = values.some((value, i) => value !== calculated[i]);

  // The browser checks required, min, max and whole-number rules first.
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setCalculated(values);
  }

  return (
    <>
      <h3 className="font-serif text-3xl leading-tight tracking-[-0.025em] text-ink">
        {calculator.title}
      </h3>
      <p className="mt-2 mb-5 text-[15px] text-accent">
        {calculator.description}
      </p>
      <form onSubmit={handleSubmit}>
        <div className="grid gap-x-5 gap-y-4 min-[420px]:grid-cols-2">
          {calculator.fields.map((field, i) => (
            <label
              key={field.label}
              className="flex flex-col justify-end gap-1.5 text-[13px] font-semibold text-ink"
            >
              {field.label}
              <input
                type="number"
                inputMode={field.min < 0 ? "text" : "decimal"}
                required
                min={field.min}
                max={field.max}
                step={field.step}
                value={values[i]}
                onChange={(e) => {
                  const next = e.currentTarget.value;
                  setValues(values.map((v, j) => (j === i ? next : v)));
                }}
                className="w-full min-w-0 border border-[#8a8f8f] bg-white px-2.5 py-2.5 text-base font-normal"
              />
            </label>
          ))}
        </div>
        <div className="mt-6 mb-5 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="min-h-12 bg-navy px-6 text-sm font-medium text-white transition-colors hover:bg-accent"
          >
            Calculate
          </button>
          <button
            type="button"
            onClick={() => {
              setValues(defaults);
              setCalculated(defaults);
            }}
            className="p-2 text-accent underline underline-offset-4 hover:text-ink"
          >
            Reset
          </button>
          {isStale && (
            <span className="text-[13px] text-muted-foreground">
              Select Calculate to update the result.
            </span>
          )}
        </div>
      </form>
      <div
        aria-live="polite"
        className={`bg-navy px-6 py-5 text-white transition-opacity ${isStale ? "opacity-60" : ""}`}
      >
        {outcome.result ? (
          <Result result={outcome.result} />
        ) : (
          <p>{outcome.error}</p>
        )}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {calculator.note}
        {calculator.links?.map((link) => (
          <span key={link.href}>
            {" "}
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-accent"
            >
              {link.label}
            </a>
            .
          </span>
        ))}
      </p>
    </>
  );
}

function Result({ result }: { result: CalculatorResult }) {
  const largest = Math.max(1, ...(result.bars ?? []).map((b) => b.amount));
  return (
    <>
      <p className="text-xs font-semibold tracking-[0.09em] text-[#dfc58d] uppercase">
        {result.label}
      </p>
      <p className="mt-1 font-serif text-[clamp(1.75rem,3.4vw,2.9rem)] leading-tight [overflow-wrap:anywhere]">
        {result.value}
      </p>
      <p className="mt-2 text-sm">{result.description}</p>
      {result.detail && (
        <p className="mt-2 text-sm text-[#d7e0e7]">{result.detail}</p>
      )}
      {result.bars?.map((bar, i) => (
        <div key={bar.label} className="mt-3 text-xs">
          {bar.label}: {money(bar.amount)}
          <div className="mt-1 h-1.5 bg-[#465364]">
            <div
              className={`h-full ${i === 0 ? "bg-gold" : "bg-[#9db8cd]"}`}
              style={{ width: `${Math.max(0, (bar.amount / largest) * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </>
  );
}
