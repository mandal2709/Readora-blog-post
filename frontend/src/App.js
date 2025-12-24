import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignIn from './component/signIn';
import Signup from './component/signup';
import LandingPage from './component/landingPage';
import Home from './component/home';
import CreateBlog from './component/createBlog';
import UpdateBlog from './component/updateBlog';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LandingPage/>} />
        <Route path='/signin' element={<SignIn />} />
        <Route path='/signup' element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path='/createblog' element={<CreateBlog />} />
        <Route path='/updateblog/:id' element={<UpdateBlog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
