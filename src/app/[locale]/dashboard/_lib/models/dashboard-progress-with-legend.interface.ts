export interface ISectionAndLabelColor {
	[key: number]: {
		labelColor: string;
		sectionColor: string;
	};
}

export interface IDashboardProgressWithLegendProps {
	values?: Readonly<number[]>;
	legendLabels: Readonly<string>[];
	isLoading: boolean;
}
