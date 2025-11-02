export interface IFieldError {
	message: string;
	errors?: {
		param?: string;
		msg?: string;
		value?: string;
		location?: string;
		message?: string;
	}[];
}
