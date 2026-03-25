import Container from "../components/Container";
import { motion } from "framer-motion";
import { pageAnimation } from "../utils/animations";
import classes from "./ProsCons.module.css";
import { comparisonData } from "../data/comparisonData";

function ProsConsPage() {
  return (
    <Container>
      <motion.div
        variants={pageAnimation}
        initial="hidden"
        animate="show"
        exit="exit"
      >
        <h1 className={classes.title}>Electric vs Petrol Comparison</h1>
        <table className={classes.table}>
          <thead>
            <tr>
              <th>Feature</th>
              <th>⚡ Electric Car</th>
              <th>⛽ Petrol / Diesel Car</th>
            </tr>
          </thead>
          <tbody>
            {comparisonData.map((item) => (
              <tr key={item.feature}>
                <td>{item.feature}</td>
                <td>
                  <span className={classes.badgeElectric}>{item.electric}</span>
                </td>
                <td>
                  <span className={classes.badgePetrol}>{item.petrol}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </Container>
  );
}

export default ProsConsPage;
