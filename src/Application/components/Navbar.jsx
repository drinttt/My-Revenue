import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>My Revenue</h2>

      <div style={styles.links}>
        <NavLink
          to="/"
          style={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/salary"
          style={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          Salary
        </NavLink>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#111827",
    color: "white",
  },
  logo: {
    margin: 0,
  },
  links: {
    display: "flex",
    gap: "20px",
  },
  link: {
    textDecoration: "none",
    color: "#9CA3AF",
  },
  activeLink: {
    textDecoration: "none",
    color: "white",
    fontWeight: "bold",
  },
};

export default Navbar;