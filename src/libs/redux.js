const __DO_NOT_USE__ActionTypes = {
  type: "@@redux/INITj.6.g.8.k",
};

function createStore(reducer, preloadedState) {
  let state = reducer(preloadedState, __DO_NOT_USE__ActionTypes);
  const listenters = [];
  return {
    getState() {
      return state;
    },
    dispatch(action) {
      state = reducer(state, action);
      listenters.forEach((listener) => listener());
    },
    subscribe(listener) {
      listenters.push(listener);
      return () => {
        const index = listenters.indexOf(listener);

        if (index !== -1) {
          listenters.splice(index, 1);
        }
      };
    },
  };
}

export default createStore;
