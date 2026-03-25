import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { petrolPrices } from "../data/petrolPrices";
import { electricityPrices } from "../data/electricityPrices";
import classes from "./PriceChart.module.css";

function PriceChart() {
  const data = petrolPrices.map((item, index) => ({
    year: item.year,
    petrol: item.price,
    electricity: electricityPrices[index].price,
  }));

  return (
    <div className={classes.chartContainer}>
      <h2>Fuel vs Electricity Price History</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="petrol" fill="#ef4444" radius={[5, 5, 0, 0]} />
          <Bar dataKey="electricity" fill="#3b82f6" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PriceChart;
