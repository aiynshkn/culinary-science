"use client";

import { useState } from "react";

// How many millilitres (volume) or grams (weight) are in 1 of each unit.
const units = {
  tsp: { label: "Teaspoon (tsp)", type: "volume", base: 4.93 },
  tbsp: { label: "Tablespoon (tbsp)", type: "volume", base: 14.79 },
  cup: { label: "Cup", type: "volume", base: 240 },
  ml: { label: "Millilitre (ml)", type: "volume", base: 1 },
  l: { label: "Litre (l)", type: "volume", base: 1000 },
  g: { label: "Gram (g)", type: "weight", base: 1 },
  kg: { label: "Kilogram (kg)", type: "weight", base: 1000 },
  oz: { label: "Ounce (oz)", type: "weight", base: 28.35 },
  lb: { label: "Pound (lb)", type: "weight", base: 453.6 },
};

// Grams in 1 cup of each ingredient. Needed to go between volume and weight
// (1 cup of flour weighs much less than 1 cup of sugar).
const ingredients = {
  water: { label: "Water / Broth", gramsPerCup: 240 },
  milk: { label: "Milk", gramsPerCup: 245 },
  oil: { label: "Olive oil", gramsPerCup: 216 },
  butter: { label: "Butter", gramsPerCup: 227 },
  flour: { label: "Flour", gramsPerCup: 125 },
  sugar: { label: "Sugar", gramsPerCup: 200 },
  rice: { label: "Rice (uncooked)", gramsPerCup: 185 },
  salt: { label: "Salt", gramsPerCup: 288 },
  tomatoes: { label: "Crushed tomatoes", gramsPerCup: 245 },
};

function convert(amount, from, to, ingredient) {
  const a = units[from];
  const b = units[to];
  let value = amount * a.base; // now in ml or g

  if (a.type !== b.type) {
    const gramsPerMl = ingredients[ingredient].gramsPerCup / 240;
    value = a.type === "volume" ? value * gramsPerMl : value / gramsPerMl;
  }
  return value / b.base;
}

const fieldClass = "w-full rounded bg-ink px-4 py-3 text-sm text-white outline-none";

export default function Converter() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [ingredient, setIngredient] = useState("");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState("");

  function handleConvert() {
    const n = parseFloat(amount);
    if (!from || !to || Number.isNaN(n)) {
      setResult("Choose both units and enter a number.");
      return;
    }
    const needsIngredient = units[from].type !== units[to].type;
    if (needsIngredient && !ingredient) {
      setResult("Choose an ingredient to convert between volume and weight.");
      return;
    }
    const value = convert(n, from, to, ingredient || "water");
    const rounded = Math.round(value * 100) / 100;
    setResult(`${n} ${from} = ${rounded} ${to}`);
  }

  function handleReset() {
    setFrom("");
    setTo("");
    setIngredient("");
    setAmount("");
    setResult("");
  }

  return (
    <div className="mt-10 space-y-4">
      <div className="w-4/5 space-y-4">
        <select value={from} onChange={(e) => setFrom(e.target.value)} className={fieldClass}>
          <option value="">Convert from</option>
          {Object.entries(units).map(([key, u]) => (
            <option key={key} value={key}>{u.label}</option>
          ))}
        </select>

        <select value={to} onChange={(e) => setTo(e.target.value)} className={fieldClass}>
          <option value="">Convert to</option>
          {Object.entries(units).map(([key, u]) => (
            <option key={key} value={key}>{u.label}</option>
          ))}
        </select>

        <select value={ingredient} onChange={(e) => setIngredient(e.target.value)} className={fieldClass}>
          <option value="">Ingredient</option>
          {Object.entries(ingredients).map(([key, i]) => (
            <option key={key} value={key}>{i.label}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <input
          type="number"
          inputMode="decimal"
          placeholder="Enter Measurement"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={`${fieldClass} flex-1 placeholder:text-neutral-300`}
        />
        <button onClick={handleConvert} className="rounded bg-ink px-4 text-sm text-white hover:bg-neutral-700">
          Convert
        </button>
      </div>

      <div>
        <p className="text-sm font-semibold">Result :</p>
        <p className="mt-2 min-h-11 rounded bg-ink px-4 py-3 text-sm text-white">{result}</p>
      </div>

      <button onClick={handleReset} className="rounded bg-ink px-5 py-2 text-sm text-white hover:bg-neutral-700">
        Reset
      </button>
    </div>
  );
}
