import './App.css';
import ButtonComponent from './components/ButtonComponent';
import ImageComponent from './components/ImageComponent';

import reactLogo from './assets/react-logo.png';
import devImg from './assets/developer.png';

function App() {
  return (
    <div className="main-container">
      {/* 1. Primo Button Viola */}
      <ButtonComponent buttonText="Sono un button" />

      {/* 2. Prima Immagine (Logo React) */}
      <ImageComponent src={reactLogo} alt="React Logo" />

      {/* 3. Secondo Button */}
      <ButtonComponent buttonText="Sono un button collegato alle immagini" />

      {/* 4. Seconda Immagine (Developer) */}
      <ImageComponent src={devImg} alt="Developer Illustration" />

      {/* 5. Terzo Button */}
      <ButtonComponent buttonText="Sono un button collegato alle immagini" />

      {/* 6. Quarto Button Viola */}
      <ButtonComponent buttonText="Sono un nuovo button, sto altrove" />
    </div>
  );
}

export default App;