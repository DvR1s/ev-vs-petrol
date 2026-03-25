export function yearlyFuelCost(km, consumption, price) {
  return (km / 100) * consumption * price;
}

export function fiveYearFuelCost(yearlyCost) {
  return yearlyCost * 5;
}

export function formatMoney(value) {
  return new Intl.NumberFormat("en-US").format(value);
}
