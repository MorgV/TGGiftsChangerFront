export const sessionStorageClient = {
	getSessionStorageValue(key: string, defaultValue?: any) {
		const value = sessionStorage.getItem(key);
		if (value) {
			return JSON.parse(value);
		} else {
			return defaultValue;
		}
	},

	setSessionStorageValue(key: string, value: any) {
		sessionStorage.setItem(key, JSON.stringify(value));
	},
};
