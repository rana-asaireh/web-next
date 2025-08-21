export interface ISwitchUserLandingPageButtonSchema {
	onClick: () => void;
	label: string;
}
export interface IHeaderUserInfo {
	userName: string;
	userType?: string;
	isLoading: boolean;
}
