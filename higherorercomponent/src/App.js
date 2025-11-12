import logo from './logo.svg';
import './App.css';
import ClickCounter from './components/ClickCounter';
import HourCount from './components/HourCounter';

function App() {
  return (
    <div className="App">
      <ClickCounter />
      <HourCount/>
    </div>
  );
}

export default App;
