import { userReducer } from "./reducers/user.reducer.js"
import { todosReducer } from "./reducers/todos.reducer.js"

const { createStore, combineReducers } = Redux

const rootReducer = combineReducers({
    userModule: userReducer,
    // todosModulue: todosReducer
})

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
export const store = createStore(rootReducer, composeEnhancers())

// window.gStore = store

// store.subscribe(() => {
//     console.log('Current state is: ', store.getState())
// })