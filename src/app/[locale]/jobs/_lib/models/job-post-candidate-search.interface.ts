export interface IJobPostCandidateSearch {
	_id: string;
	jobInformation: {
		jobTitle: string;
	};
	companyName?: string;
}

export interface IJobPostCandidateSearchDocs {
	docs: IJobPostCandidateSearch[];
	jobseekers: string[];
}
