export interface IReturnUseRateApplication {
	rate: number;
	setRate: (rate: number) => void;
	loading: boolean;
	error: Error | null;
	openRateApplicationModal: boolean;
	setRateApplicationModal: (opened: boolean) => void;
	handleSubmitRateApplication: ({
		rating,
		comment
	}: {
		rating: number;
		comment: string;
	}) => void;
}
