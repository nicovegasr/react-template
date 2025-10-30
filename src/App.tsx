import { BrowserRouter } from "react-router-dom";
import './App.css';
import { ToastProvider } from "./features/commons/contexts/ToastProvider";
import { Router } from './routes/Router';

const App = () =>
  <BrowserRouter>
    <ToastProvider>
      <Router />
    </ToastProvider>
  </BrowserRouter>

export default App
