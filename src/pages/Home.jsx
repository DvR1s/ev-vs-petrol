import { motion } from "framer-motion";
import Container from "../components/Container";
import classes from "./Home.module.css";
import { pageAnimation } from "../utils/animations";

function Home() {
  return (
    <Container>
      <motion.div
        variants={pageAnimation}
        initial="hidden"
        animate="show"
        exit="exit"
      >
        <section className={classes.hero}>
          <h1>Electric vs Petrol Cars in Lithuania</h1>
          <p className={classes.subtitle}>
            Compare fuel costs, electricity prices, and real driving costs.
          </p>
        </section>

        <section className={classes.introBox}>
          <p>
            Nowadays, many people are asking themselves a question – is it worth
            buying an electric car and is now the right time to switch from
            petrol or diesel? Fuel prices are constantly changing, electricity
            prices are rising, and electric cars are becoming more popular every
            year.
          </p>
          <p>
            This website helps you compare electric and petrol cars based on
            real costs: price per 100 km, yearly fuel costs, and popular car
            consumption data in Lithuania.
          </p>
        </section>

        <section className={classes.cards}>
          <div className={classes.card}>
            <h3>Fuel Price History</h3>
            <p>See how petrol and electricity prices changed over time.</p>
          </div>

          <div className={classes.card}>
            <h3>Cost Calculator</h3>
            <p>Calculate how much you spend per year on fuel or electricity.</p>
          </div>

          <div className={classes.card}>
            <h3>Car Comparison</h3>
            <p>Compare popular electric and petrol cars in Lithuania.</p>
          </div>
        </section>

        <section className={classes.infoBox}>
          <h2>Why Compare?</h2>
          <p>
            Electric cars are cheaper to drive but more expensive to buy. Petrol
            cars are cheaper to buy but more expensive to run. The real answer
            depends on how much you drive per year and fuel prices. Use this
            tool to calculate and compare real costs.
          </p>
        </section>
      </motion.div>
    </Container>
  );
}

export default Home;
