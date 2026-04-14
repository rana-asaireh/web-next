export interface IBenefits {
	_id: string;
	job_post_enabled: boolean;
	job_seeker_enabled: boolean;
	name: string;
	order: number;
	translations: {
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
	};
	icon?: string;
}
