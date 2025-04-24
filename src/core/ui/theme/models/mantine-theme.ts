export interface IItemVars {
	root: {
		[key: string]: string;
	};
}

export interface IVars {
	[key: string]: () => IItemVars;
}

export interface IInputVars {
	wrapper: {
		[key: string]: string;
	};
}
