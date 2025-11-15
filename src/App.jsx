import { useContext } from 'react';
import { CounterContext } from './context/CounterContext';

function App() {
  const { state, dispatch } = useContext(CounterContext);

  const increase = () => {
    dispatch({
      type: 'INCREMENT',
    });
  };

  const decrement = () => {
    dispatch({
      type: 'DECREMENT',
    });
  };

  const reset = () => {
    dispatch({
      type: 'RESET',
    });
  };
  
  return (
    <div>
      <h1>Count: {state.count}</h1>

      <button onClick={increase}>Increase</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;
