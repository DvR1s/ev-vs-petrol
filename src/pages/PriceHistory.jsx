import Container from "../components/Container";
import PriceChart from "../components/PriceChart";
import { motion } from "framer-motion";
import { pageAnimation } from "../utils/animations";

function PriceHistory() {
  return (
    <Container>
      <motion.div
        variants={pageAnimation}
        initial="hidden"
        animate="show"
        exit="exit"
      >
        <PriceChart />
      </motion.div>
    </Container>
  );
}

export default PriceHistory;
