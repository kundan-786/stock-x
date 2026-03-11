import logo from './logo.svg';
import './App.css';
import LandingPage from './pages/LandingPage';
import { BrowserRouter, Route, Routes } from 'react-router';
import Details from './pages/Details';
import Header from './components/Header';

function App() {
  return (
    <div className="App">
   <Header />
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<LandingPage />} />
    <Route path='/details' element={<Details />} />
   </Routes>
   
   </BrowserRouter>
    </div>
  );
}

export default App;
