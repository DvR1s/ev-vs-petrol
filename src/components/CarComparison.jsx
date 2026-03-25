import { useState } from "react";
import { electricCars, petrolCars } from "../data/cars";
import { formatMoney } from "../utils/calculations";
import classes from "./CarComparison.module.css";

function CarComparison() {
  const [km, setKm] = useState(15000);
  const [petrolPrice, setPetrolPrice] = useState(1.45);
  const [electricPrice, setElectricPrice] = useState(0.23);

  function yearlyCost(consumption, price) {
    return (km / 100) * consumption * price;
  }

  const cheapestElectric = Math.min(
    ...electricCars.map((car) => yearlyCost(car.consumption, electricPrice)),
  );

  const cheapestPetrol = Math.min(
    ...petrolCars.map((car) => yearlyCost(car.consumption, petrolPrice)),
  );

  return (
    <div className={classes.comparison}>
      <h2>Car Comparison</h2>
      <div className={classes.topControls}>
        <div className={classes.controlBox}>
          <label>Kilometers per year</label>
          <input
            type="number"
            value={km}
            onChange={(e) => setKm(e.target.value)}
          />
          <span>km</span>
        </div>
        <div className={classes.controlBox}>
          <label>Petrol price</label>
          <input
            type="number"
            step="0.01"
            value={petrolPrice}
            onChange={(e) => setPetrolPrice(e.target.value)}
          />
          <span>€/L</span>
        </div>
        <div className={classes.controlBox}>
          <label>Electricity price</label>
          <input
            type="number"
            step="0.01"
            value={electricPrice}
            onChange={(e) => setElectricPrice(e.target.value)}
          />
          <span>€/kWh</span>
        </div>
      </div>
      <div className={classes.tables}>
        {/* Electric */}
        <div>
          <h3>Electric Cars</h3>
          <table>
            <thead>
              <tr>
                <th>Car</th>
                <th>kWh/100km</th>
                <th>Cost / 100km</th>
                <th>Yearly</th>
              </tr>
            </thead>
            <tbody>
              {electricCars.map((car) => (
                <tr
                  key={car.name}
                  className={
                    yearlyCost(car.consumption, electricPrice) ===
                    cheapestElectric
                      ? classes.cheapest
                      : ""
                  }
                >
                  <td>{car.name}</td>
                  <td>{car.consumption}</td>
                  <td>€{(car.consumption * electricPrice).toFixed(2)}</td>
                  <td>
                    €
                    {formatMoney(
                      yearlyCost(car.consumption, electricPrice).toFixed(0),
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Petrol */}
        <div>
          <h3>Petrol / Diesel Cars</h3>
          <table>
            <thead>
              <tr>
                <th>Car</th>
                <th>L/100km</th>
                <th>Cost / 100km</th>
                <th>Yearly</th>
              </tr>
            </thead>
            <tbody>
              {petrolCars.map((car) => (
                <tr
                  key={car.name}
                  className={
                    yearlyCost(car.consumption, petrolPrice) === cheapestPetrol
                      ? classes.cheapest
                      : ""
                  }
                >
                  <td>{car.name}</td>
                  <td>{car.consumption}</td>
                  <td>€{(car.consumption * petrolPrice).toFixed(2)}</td>
                  <td>
                    €
                    {formatMoney(
                      yearlyCost(car.consumption, petrolPrice).toFixed(0),
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CarComparison;
