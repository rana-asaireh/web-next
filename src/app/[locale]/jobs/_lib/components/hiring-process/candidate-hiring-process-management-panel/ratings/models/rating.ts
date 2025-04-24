import {IProcessLogCreatedBy} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/models/process-logs.interface';

export interface IRatings {
	ratingsCount: number;
	avgRating: number;
	ratingPercentages: IRatingPercentages;
	ratings: IRating[];
}

export interface IRatingPercentages {
	1?: number;
	2?: number;
	3?: number;
	4?: number;
	5?: number;
}

export interface IRating {
	rating: number;
	comment: string;
	createdBy: IRatingCreatedBy;
}

export interface IRatingCreatedBy extends IProcessLogCreatedBy {
	contactInfo?: {
		firstNameOfContactPerson: string;
		lastNameOfContactPerson: string;
	};
}

export type IRatingPercentageIndexing = 1 | 2 | 3 | 4 | 5;
