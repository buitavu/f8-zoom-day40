import createStore from "../libs/redux";
import reducer from "./reducer/taskReducer";
import { initState } from "./reducer/taskReducer";

const store = createStore(reducer, initState);
export default store;
