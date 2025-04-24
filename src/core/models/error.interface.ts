export interface IErrorMessage {
	property: string;
	error: {
		message: string;
		rule: string;
	};
}
export type ISingleErrorMessage = Error & {
	field: string;
};
export interface IErrorDetail {
	message: string;
	type: string;
	ref: {
		name: string;
	};
}

export interface IErrorObject {
	[key: string]: IErrorDetail | IErrorObject;
}
