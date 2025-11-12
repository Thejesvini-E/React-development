import logo from './logo.svg';
import './App.css';
import Greeting from './components/Greeting';
import Counter from './components/Counter';
//import MyClass, { HelperComponent } from './components/BasicClass'
// import BasicClass from './components/BasicClass';
//import BasicFunction from './components/BasicFunction';
function App() {
  // let obj={
  //   nm:"loki",
  //   loca:"Pondy"
  // }
  // let arr=[5,6,8,7];
  // let a=10;
  return ( 
    <div className="App">
      {/* <MyClass name="theju"/>
      <HelperComponent clg="Skcet"/>
      <BasicFunction/> */}
      {/* <Greeting name="tartun" user={obj} newArr={arr} variable={arr}  />
      <Greeting name="loki"  user={obj} newArr={arr}/> */}

      <Counter/>
    </div>
  );
}

export default App;
