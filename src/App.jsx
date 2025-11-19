import { BrowserRouter, Route, Routes } from 'react-router';
import { App1 } from './context/ThemeContext';
import { App2 } from './context/ThemeContextTwo';
import { App3 } from './context/ThemeContextThree';
import { App4 } from './context/ThemeContextFour';

export function App() {
  return (
          <BrowserRouter>
            <Routes>
              <Route path='/' element={<App1/>} />
              <Route path='/app2' element={<App2/>} />
              <Route path='/app3' element={<App3/>} />
              <Route path='/app4' element={<App4/>} />
            </Routes>
          </BrowserRouter>
  );
}
