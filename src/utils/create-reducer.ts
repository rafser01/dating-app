export interface Action {
  type: string
}

export type Handlers<S, A extends Action> = Record<string, (state: S, action: A) => S>

export function createReducer<S, A extends Action>(initialState: S, handlers: Handlers<S, A>) {
  return function reducer(state = initialState, action: A) {
    if (handlers.hasOwnProperty(action.type)) {
      return handlers[action.type](state, action);
    } else {
      return state;
    }
  };
}
