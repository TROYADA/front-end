// reducer.js
import { SET_DATA } from '../actions/setItem';
import { ADD_ITEM } from '../actions/addItem';

const initialState = {};

function dataReducer(state = initialState, action) {
    switch (action.type) {
        case SET_DATA:
            const newState = {};
            action.payload.forEach(item => {
                newState[item.id] = item;
            });
            return newState;
        case ADD_ITEM:
            return {
                ...state,
                [action.payload.id]: action.payload
            };
        default:
            return state;
    }
}

export default dataReducer;
