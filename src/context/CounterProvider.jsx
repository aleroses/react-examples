import { useReducer } from 'react';
import {
  CounterReducer,
  initialState,
} from '../reducer/CounterReducer';
import { CounterContext } from './CounterContext';

export const CounterProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    CounterReducer,
    initialState
  );

  return (
    <CounterContext.Provider value={{ state, dispatch }}>
      {children}
    </CounterContext.Provider>
  );
};
