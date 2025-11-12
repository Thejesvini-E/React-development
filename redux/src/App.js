import logo from './logo.svg';
import './App.css';
import { Provider } from 'react-redux';
import { Store } from './oldredux/Store';
import CounterApp from './components/CounterApp';
import { store } from './store/ReduxStore';
function App() {
  return (
    <div className="App">
      <Provider store={store}>
      <CounterApp/>
      </Provider>
    </div>
  );
}

export default App;
