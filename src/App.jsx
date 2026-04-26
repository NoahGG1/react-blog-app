import{BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BlogPostPage from "./components/blog/BlogPostPage";
import IndividualPostPage from "./components/blog/IndividualPostPage";
import ContactPage from "./components/blog/ContactPage";
import Login from "./components/LogIn/Login";
import HomePage from "./components/blog/HomePage";
import { AuthProvider } from './components/LogIn/AuthProvider';
import './App.css'



function App() {
  return(
    <AuthProvider>
    <BrowserRouter>
    <div className="app">
    <Navbar />
    <main className= "main-content">
      <Routes>
        <Route path = "/" element = {<HomePage/>} />
        <Route path = "/login" element = {<Login />} />
        <Route path = "/blog" element = {<BlogPostPage/>} />
        <Route path = "/post/:id" element = {<IndividualPostPage/>} />
        <Route path = "/contact" element = {<ContactPage/>} />
      </Routes>
      </main>
      <Footer/>
      </div>
    </BrowserRouter>
    </AuthProvider>
  );
}
export default App