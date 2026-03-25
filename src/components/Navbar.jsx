import { Link } from "react-router-dom";
import classes from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={classes.nav}>
      <h2>EV vs Petrol LT</h2>
      <div className={classes.links}>
        <Link to="/">Home</Link>
        <Link to="/prices">Price History</Link>
        <Link to="/calculator">Calculator</Link>
        <Link to="/comparison">Comparison</Link>
        <Link to="/pros-cons">Pros & Cons</Link>
      </div>
    </nav>
  );
}

export default Navbar;
