import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainNavbar from "./component/MainNavbar";

import Login from "./pages/Login";
import SearchTrain from "./pages/SearchTrain";
import Signup from "./pages/Signup";
import Passenger from "./pages/Passenger";
import Payment from "./pages/Payment";
import Confirmation from "./pages/Confirmation";
import Availability from "./pages/Availability";
import UserProfile from "./pages/UserProfile";
import PassengerMasterList from "./pages/PassengerMaster";
import Admin from "./pages/Admin";

function App() {
  return (
    
    <BrowserRouter>

      <MainNavbar />

      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/search" element={<SearchTrain/>} />
        <Route path="/passenger" element={<Passenger />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/availability" element={<Availability />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/passenger-list" element={<PassengerMasterList />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;