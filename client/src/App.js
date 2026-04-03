import './App.css';
import { Routes, Route } from 'react-router-dom';
import Homepage from './pages/Home';
import { SocketProvider } from './providers/Socket';

function App() {
  return (
    <>
      <div className='App'>
        <Routes>
          <SocketProvider>
            <Route path="/" element={<Homepage />} />
          </SocketProvider>
          <Route path="/about" element={<h1>About Page</h1>} />
          <Route path="/contact" element={<h1>Contact Page</h1>} />
        </Routes>
      </div>
    </>
  );
}

export default App;
