import { useState } from "react";
import { sessionStorageClient } from "../api/sessionStorage";

export const usePersistState = <T>(defaultValue: T, key: string) => {
	const [state, setState] = useState(sessionStorageClient.getSessionStorageValue(key, defaultValue));

	const setPersistsState = (newState: T) => {
		sessionStorageClient.setSessionStorageValue(key, newState);
		setState(newState);
	};

	return [state, setPersistsState];
};
