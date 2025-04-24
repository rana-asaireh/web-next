export interface ISwitchUserLandingPageButtonSchema {
	onClick: () => void;
	label: string;
}
export interface IMainLayoutHeaderUserInfo {
	userName: string;
	userType?: string;
	isLoading: boolean;
}
