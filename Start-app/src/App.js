import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home/Home';
import Equalizerwindow from './components/Equalizer/Equalizer-window';
import Moods from './components/Moods/Moods';
import Film from './components/Film/Film';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/moods' element={<Moods />} />
        <Route path='/equalizer' element={<Equalizerwindow />} />
        <Route path='/film' element={< Film />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
