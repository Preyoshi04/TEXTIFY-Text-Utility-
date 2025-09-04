import './App.css';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import About from './components/About';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from './components/Footer';

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const setToggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#030A26';
      showAlertMsg("Dark Mode Enabled", "success");
      document.title = "Textify - Dark Mode";
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlertMsg("Light Mode Enabled", "success");
      document.title = "Textify - Light Mode";
    }
  };

  const showAlertMsg = (message, status) => {
    setAlert({
      msg: message,
      type: status
    });
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  };


  return (
    <Router>
      <Navbar mode={mode} toggleMode={setToggleMode}/>
      <Alert alertmsg={alert}/>

      <div className="container">
        <Routes>
          <Route path="/" element={<TextForm heading="Enter your text below:" mode={mode} showAlertMsg={showAlertMsg}/>} />
          <Route path="/about" element={<About mode={mode}/>} />
        </Routes>
      </div>
      <Footer mode={mode}/>
    </Router>
  );
}
export default App;
