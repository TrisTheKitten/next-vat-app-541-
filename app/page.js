"use client";

import { useState } from "react";

const DEFAULT_RATE = "20";
const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export default function Home() {
  const [amount, setAmount] = useState("100");
  const [rate, setRate] = useState(DEFAULT_RATE);
  const [mode, setMode] = useState("add");

  const parsedAmount = parseFloat(amount);
  const parsedRate = parseFloat(rate);
  const vatMultiplier = Number.isFinite(parsedRate) ? parsedRate / 100 : 0;
  const amountIsValid = parsedAmount >= 0 && Number.isFinite(parsedAmount);

  let net = 0;
  let vat = 0;
  let gross = 0;

  if (amountIsValid) {
    if (mode === "add") {
      net = parsedAmount;
      vat = net * vatMultiplier;
      gross = net + vat;
    } else {
      gross = parsedAmount;
      net = gross / (1 + vatMultiplier || 1);
      vat = gross - net;
    }
  }

  return (
    <div className="page">
      <main className="calculator" aria-labelledby="calculator-title">
        <section className="calculator__card">
          <header className="calculator__header">
            <h1 id="calculator-title">VAT calculator</h1>
            <p>Enter an amount and VAT rate to see the net, tax, and gross totals.</p>
          </header>

          <form className="calculator__form" onSubmit={(event) => event.preventDefault()}>
            <label className="field">
              <span className="field__label">Amount</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                aria-describedby="amount-help"
              />
              <small id="amount-help">Use the value before or after VAT depending on the calculation mode.</small>
            </label>

            <label className="field">
              <span className="field__label">VAT rate (%)</span>
              <input
                type="number"
                min="0"
                step="0.1"
                value={rate}
                onChange={(event) => setRate(event.target.value)}
              />
            </label>

            <fieldset className="segmented" role="radiogroup" aria-label="Calculation mode">
              <legend className="segmented__legend">Calculation mode</legend>
              <label className={mode === "add" ? "segmented__option segmented__option--active" : "segmented__option"}>
                <input
                  type="radio"
                  name="mode"
                  value="add"
                  checked={mode === "add"}
                  onChange={(event) => setMode(event.target.value)}
                />
                <span>Net ? Gross</span>
              </label>
              <label className={mode === "remove" ? "segmented__option segmented__option--active" : "segmented__option"}>
                <input
                  type="radio"
                  name="mode"
                  value="remove"
                  checked={mode === "remove"}
                  onChange={(event) => setMode(event.target.value)}
                />
                <span>Gross ? Net</span>
              </label>
            </fieldset>
          </form>

          <section className="calculator__results" aria-live="polite">
            {amountIsValid ? (
              <dl>
                <div className="result">
                  <dt>Net amount</dt>
                  <dd>{formatter.format(net || 0)}</dd>
                </div>
                <div className="result">
                  <dt>VAT ({rate || DEFAULT_RATE}%)</dt>
                  <dd>{formatter.format(vat || 0)}</dd>
                </div>
                <div className="result result--highlight">
                  <dt>Gross total</dt>
                  <dd>{formatter.format(gross || 0)}</dd>
                </div>
              </dl>
            ) : (
              <p className="calculator__message">
                Enter a number to calculate VAT. Negative values are not supported.
              </p>
            )}
          </section>
        </section>
      </main>
    </div>
  );
}