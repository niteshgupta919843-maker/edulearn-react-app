import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "./Components/Navbar";
import { Home } from "./Components/Home";
import { Contact } from "./Components/Contact";
import { Course } from "./Components/Course";
import { About } from "./Components/About";
import { Login } from "./Components/Login";
import { Signup } from "./Components/Signup";
import { StartLearning } from "./Components/StartLearning";
import { ExploreCourses } from "./Components/ExploreCourses";
import { AccountCreated } from "./Components/AccountCreated";


function App() {
  return (
    <BrowserRouter>
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Course/>}/>
        <Route path="/contact" element={<Contact />} />
        <Route   path="/about" element={<About/>}/>
        <Route  path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/login" element={<Signup/>}/>
        <Route path="/signup" element={<Login/>}/>
        <Route path="/startlearning" element={<StartLearning/>}/>
        <Route path="/explorecourse" element={<ExploreCourses/>} />
        <Route path="/createdaccount" element={<AccountCreated/>}/>
     
      </Routes>
    </BrowserRouter>
  );
}

export default App;
