export interface IWindowRecaptcha {
	grecaptcha?: {
		enterprise: {
			ready: (callback: () => void) => void;
			execute: (
				siteKey: string,
				options: {action: string}
			) => Promise<string>;
		};
	};
}
