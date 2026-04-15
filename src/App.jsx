import { BrowserRouter, Routes, Route } from "react-router-dom";

import Approutes from "./Application/routes/AppRoutes";

function App() {
  return (
    <BrowserRouter>
      {/* <Routes> */}
        <Approutes />
      {/* </Routes> */}
    </BrowserRouter>
  );
}

export default App;