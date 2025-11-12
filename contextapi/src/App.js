import logo from './logo.svg';
import './App.css';
import Principal from './component/principal';
//import Principal from 'src\component\Principal.jsx';



function App() {
  let message="Today you have exam";
  return (
    <div className="App">
      <Principal message={message}/>
    </div>
  );
}

export default App;
