import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Views/Home';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import News from './Views/News';
import TamilNadu from './Views/TN';
import India from './Views/India';
import Videos from './Views/Videos';
import ContactUs from './Views/Contect-us';
import Category_page from './components/category';
import World from './Views/World';
import { ToastContainer } from 'react-toastify';
import Gallery_Image from './components/category/gallery';
import Video_Image from './components/category/video';
import Sports_News from './Views/Sports';
import PageNotFound from './components/404';

function App() {
  return (
    <div className="App">
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home />} />
      <Route path='*' element={<PageNotFound />} />
      <Route path='/News' element={<News />} />
      <Route path='/TamilNadu-news' element={<TamilNadu />} />
      <Route path='/India-news' element={<India />} />
      <Route path='/World-news' element={<World />} />
      <Route path='/Sports-news' element={<Sports_News />} />
      <Route path='/News-videos' element={<Videos />} />
      <Route path='/Contact-us' element={<ContactUs />} />
      <Route path='/Category-list/:id' element={<Category_page />} />
      <Route path='/Gallery-list/:id' element={<Gallery_Image />} />
      <Route path='/Video-list/:id' element={<Video_Image />} />
     </Routes>
     </BrowserRouter>
     <ToastContainer
        position="bottom-right"
        autoClose={1500}
        hideProgressBar={true}
        closeOnClick={true}
        pauseOnHover={true}
        draggable={true}
        // theme="colored"
        toastStyle={{
          background: "white",
          color: "black",
          borderRadius: "10px",
          fontSize: "15px",
          padding: "10px",
          textAlign: "left",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        }}
      />
    </div>
  );
}

export default App;
