import { store } from '../store';
import { reducer } from '../store/reducer';

export type State = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type Reducer = ReturnType<typeof reducer>;
