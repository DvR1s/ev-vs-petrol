import Container from "../components/Container";
import CarComparison from "../components/CarComparison";
import { motion } from "framer-motion";
import { pageAnimation } from "../utils/animations";
import classes from "./Comparison.module.css";

function Comparison() {
  return (
    <Container>
      <motion.div
        variants={pageAnimation}
        initial="hidden"
        animate="show"
        exit="exit"
      >
        <div className={classes.hero}>
          <h1>Top 10 Most Popular Cars in Lithuania</h1>
          <p>
            Compare electric and petrol car energy costs based on average
            consumption and current fuel prices.
          </p>
        </div>
        <CarComparison />
      </motion.div>
    </Container>
  );
}

export default Comparison;
