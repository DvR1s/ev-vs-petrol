import Container from "../components/Container";
import CostCalculator from "../components/CostCalculator";
import { motion } from "framer-motion";
import { pageAnimation } from "../utils/animations";

function Calculator() {
  return (
    <Container>
      <motion.div
        variants={pageAnimation}
        initial="hidden"
        animate="show"
        exit="exit"
      >
        <CostCalculator />
      </motion.div>
    </Container>
  );
}

export default Calculator;
