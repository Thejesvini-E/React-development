import logo from './logo.svg';
import './App.css';
import Profile from './components/Profile';
import Login from './components/Login';
import { UserProvider } from './context/userContextApi';



function App() {
  return (
    <div className="App">
      <UserProvider>
        <Profile/>
        <Login/>
      </UserProvider>
    </div>
  );
}

export default App;
