import { createContext, useContext } from "react";
import { useState, useEffect } from "react";
// import { store } from "../store";
const ReduxContext = createContext(null);

function Provider({ children, store }) {
  return (
    <ReduxContext.Provider value={store}>{children}</ReduxContext.Provider>
  );
}

function useSelector(selector) {
  const store = useStore();
  const [state, setState] = useState(() => {
    return selector(store.getState());
  });

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      return setState(selector(store.getState()));
    });
    return unsubscribe;
  }, [selector, store]);

  return state;
}

function useDispatch() {
  const store = useStore();
  return store.dispatch;
}

function useStore() {
  const store = useContext(ReduxContext);
  if (!store) {
    throw new Error("useStore phải được sử dụng bên trong Provider");
  }
  return store;
}

export { Provider, useSelector, useDispatch, useStore };
