import { combineReducers, configureStore } from "@reduxjs/toolkit";
import auth from "./slices/auth";
import storage from "redux-persist/lib/storage";
import { persistStore, persistReducer } from "redux-persist";

const persistConfig = {
	key: "root",
	storage,
	whitelist: ["auth"],
};

const rootReducer = combineReducers({
	auth,
});

const reducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
	reducer: {
		reducer,
	},
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
