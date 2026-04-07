import{BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BlogPostsPage from "./components/blog/BlogPostPage";
import IndividualPostPage from "./components/blog/IndividualPostPage";
import ContactPage from "./components/blog/ContactPage";
import './App.css'

function App() {
  return(
    <BrowserRouter>
    <div className="app">
    <Navbar />
    <main className= "main-content">
      <Routes>
        <Route path ="/" element={<BlogPostsPage />} />
        <Route path="/post/:id" element={<IndividualPostPage/>} />
        <Route path="/contact" element={<ContactPage/>} />
      </Routes>
      </main>
      <Footer/>
      </div>
    </BrowserRouter>
  );
}
export default App