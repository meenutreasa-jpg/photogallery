import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Addphoto from './components/Addphoto';
import ViewPhoto from './components/ViewPhoto';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Addphoto />}/>
      <Route path='/view' element={<ViewPhoto />}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
