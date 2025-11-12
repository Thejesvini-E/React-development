import logo from './logo.svg';
import './App.css';

import AddUser from './component/AddUser';
import ShowUsers from './component/ShowUsers';

function App() {
  return (
    <div className="App">
      <ShowUsers />
      <AddUser/>
    </div>
  );
}

export default App;
