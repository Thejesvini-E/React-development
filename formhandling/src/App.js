import logo from './logo.svg';
import './App.css';
//import ControlledForm from './component/ControlledForm';
import UncontrolledForm from './component/UncontrolledForm';
import SignupForm from './component/SignupForm';

function App() {
  return (
    <div className="App">
     {/* <UncontrolledForm /> */}
     <SignupForm/>
    </div>
  );
}

export default App;
