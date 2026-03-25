import { useState } from "react";
import classes from "./CostCalculator.module.css";
import {
  yearlyFuelCost,
  fiveYearFuelCost,
  formatMoney,
} from "../utils/calculations";

function CostCalculator() {
  const [km, setKm] = useState(10000);
  const [petrolPrice, setPetrolPrice] = useState(1.45);
  const [electricPrice, setElectricPrice] = useState(0.23);
  const [petrolConsumption, setPetrolConsumption] = useState(6.5);
  const [electricConsumption, setElectricConsumption] = useState(15);

  const petrolYearly = yearlyFuelCost(km, petrolConsumption, petrolPrice);
  const electricYearly = yearlyFuelCost(km, electricConsumption, electricPrice);

  const petrolFiveYear = fiveYearFuelCost(petrolYearly);
  const electricFiveYear = fiveYearFuelCost(electricYearly);

  return (
    <div className={classes.calculator}>
      <h2>Fuel Cost Calculator</h2>
      <div className={classes.grid}>
        <div className={classes.inputs}>
          <label>Kilometers per year: {km}</label>
          <input
            type="range"
            min="5000"
            max="30000"
            step="1000"
            value={km}
            onChange={(e) => setKm(e.target.value)}
          />
          <label>Petrol price (€/L)</label>
          <input
            type="number"
            step="0.01"
            value={petrolPrice}
            onChange={(e) => setPetrolPrice(e.target.value)}
          />
          <label>Electricity price (€/kWh)</label>
          <input
            type="number"
            step="0.01"
            value={electricPrice}
            onChange={(e) => setElectricPrice(e.target.value)}
          />
          <label>Petrol consumption (L/100km)</label>
          <input
            type="number"
            step="0.1"
            value={petrolConsumption}
            onChange={(e) => setPetrolConsumption(e.target.value)}
          />
          <label>Electric consumption (kWh/100km)</label>
          <input
            type="number"
            step="0.1"
            value={electricConsumption}
            onChange={(e) => setElectricConsumption(e.target.value)}
          />
        </div>
        <div className={classes.results}>
          <div className={classes.resultBoxPetrol}>
            <h3>Petrol Car</h3>
            <p>Yearly fuel: €{formatMoney(petrolYearly.toFixed(0))}</p>
            <p>5 years fuel: €{formatMoney(petrolFiveYear.toFixed(0))}</p>
          </div>

          <div className={classes.resultBoxElectric}>
            <h3>Electric Car</h3>
            <p>Yearly energy: €{formatMoney(electricYearly.toFixed(0))}</p>
            <p>5 years energy: €{formatMoney(electricFiveYear.toFixed(0))}</p>
          </div>
          <h2 className={classes.winner}>
            {petrolFiveYear < electricFiveYear
              ? "Petrol is cheaper to drive"
              : "Electric is cheaper to drive"}
          </h2>
          <p className={classes.difference}>
            Difference over 5 years: €
            {formatMoney(
              Math.abs(petrolFiveYear - electricFiveYear).toFixed(0),
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CostCalculator;
