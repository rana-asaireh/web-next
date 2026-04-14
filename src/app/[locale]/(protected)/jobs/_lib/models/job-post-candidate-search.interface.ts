import {ILocalizedCompanyInfoInterface} from '@users/_lib/models/employer-profile.interface';

export interface IJobPostCandidateSearch {
	_id: string;
	jobInformation: {
		jobTitle: string;
	};
	companyTranslations?: ILocalizedCompanyInfoInterface;
}

export interface IJobPostCandidateSearchDocs {
	docs: IJobPostCandidateSearch[];
	jobseekers: string[];
}
