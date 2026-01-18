export interface IStage {
	_id: string;
	name: string;
	fixed: boolean;
	fixed_name: string;
	deleted: boolean;
	deletable: boolean;
	order: number;
	skippable: boolean;
	final_stage: boolean;
	applications_count: number;
	count: number;
	translations?: {
		EN?: {name: string};
		AR?: {name: string};
		[key: string]: {name: string} | undefined;
	};
	[key: string]: unknown;
}

export interface IStageTemplate extends IStage {}

export interface IStagesList {
	docs: IStage[];
	totalDocs: number;
	page: number;
	limit: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
	totalPages: number;
	pagingCounter: number;
}

export interface IStagesTemplateList {
	docs: IStageTemplate[];
	totalDocs: number;
	page: number;
	limit: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
	pages: number;
	totalPages?: number;
	pagingCounter: number;
}
