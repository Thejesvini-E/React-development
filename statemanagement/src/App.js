import logo from './logo.svg';
import './App.css';
import CounterApp from './component/CounterApp';
import CounterAppFunc from './component/CounterAppFunc';

function App() {
  return (
    <div className="App">
      <h1>Steatmanagement</h1>
      {/* <CounterApp/> */}
      <CounterAppFunc/>
    </div>
  );
}

export default App;
