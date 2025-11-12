import logo from './logo.svg';
import './App.css';
import LogicButton, { HideMessage } from './component/LoginButton';

function App() {
  return (
    <div className="App">
      <LogicButton />
      <HideMessage/>
    </div>
  );
}

export default App;
