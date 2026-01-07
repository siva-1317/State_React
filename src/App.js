import './App.css';
import Counter from './components/Counter';
import Form from './components/Form';
import Login from './components/Login';
import Notification from './components/Notification';
import Theme from './components/Theme';
import Toggle from './components/Toggle';

function App() {
  return (
    <div className="App">
      <Counter/>
      <hr/>
      <Toggle/>
      <hr/>
      <Form/>
      <hr/>
      <Theme/>
      <hr/>
    </div>
  );
}

export default App;
