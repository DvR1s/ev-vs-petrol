import Container from "../components/Container";
import ProsCons from "../components/ProsCons";
import { motion } from "framer-motion";
import { pageAnimation } from "../utils/animations";
import classes from "./ProsConsPage.module.css";

function ProsConsPage() {
  return (
    <Container>
      <motion.div
        variants={pageAnimation}
        initial="hidden"
        animate="show"
        exit="exit"
      >
        <div className={classes.headerBox}>
          <h1>Electric vs Petrol Car Comparison</h1>
          <p>
            The information below shows average costs and characteristics of
            electric and petrol/diesel cars in Europe/Lithuania. Actual costs
            may vary depending on the car model, fuel prices, electricity
            prices, and driving habits.
          </p>
        </div>
        <ProsCons />
        <div className={classes.summaryBox}>
          <h3>Summary</h3>
          <p>
            On average, electric cars are cheaper to drive and maintain but more
            expensive to purchase. Petrol and diesel cars are cheaper to buy and
            better for long-distance driving, but fuel and maintenance costs are
            higher over time. Electric cars are most beneficial for city driving
            and daily commuting, while petrol/diesel cars are more suitable for
            long trips and areas with limited charging infrastructure.
          </p>
        </div>
      </motion.div>
    </Container>
  );
}

export default ProsConsPage;
