export type ServerErrorItem = {param?: string; msg?: string; message?: string};
export type ServerErrorPayload = {errors?: ServerErrorItem[]; message?: string};

export type CoreErrorEntry = {
	property: string;
	error: {message: string; rule: 'server'};
};
