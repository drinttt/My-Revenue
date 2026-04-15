import { Routes, Route } from "react-router-dom";

// import MainLayout from "../layouts/MainLayout.jsx";
import MainLayout from "../layoutes/MainLayout";
import Home from "../pages/Home";
// import Salary from "../features/salary/Salary"
// import SalaryPage from "../features/salary/pages/SalaryPage";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        {/* <Route path="/salary-list" element={<Salary />} /> */}
      </Route>
    </Routes>
  );
}

export default AppRoutes;