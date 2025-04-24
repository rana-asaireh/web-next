export interface PaginatedResponse {
	_id: string;
	job_post_enabled: boolean;
	job_seeker_enabled: boolean;
	name: string;
	order: number;
	translations: ResponseTranslateObject;
}

export interface ResponseTranslateObject {
	AR: {
		name: string;
		Admin: string;
		Jobseeker: string;
		Employer: string;
	};
	EN: {
		name: string;
		Admin: string;
		Jobseeker: string;
		Employer: string;
	};
}

export interface ITranslation {
	EN: {name: string};
	AR: {name: string};
}

export interface IFileResponseWithInfo {
	_id: string;
	fileDetails: {name: string; type: string};
}
