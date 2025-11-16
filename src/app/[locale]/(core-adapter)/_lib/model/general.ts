export interface IMetadataResponse {
	mainTitle: string;
	description: string;
	keywords: string[];
	logo: string;
	openGraphImage: string;
}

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
