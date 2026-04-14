import {IWorkExperience} from '@jobs/_lib/models/applicant.interface';

export const getCurrentExperience = ({
	workExperiences,
	latestPosition
}: {
	workExperiences?: IWorkExperience[];
	latestPosition?: string;
}): IWorkExperience | undefined => {
	let currentExperience =
		workExperiences?.find((item) => item.default) ?? workExperiences?.find((item) => item.currently_working);

	if (latestPosition) {
		return {...currentExperience, job: latestPosition} as IWorkExperience;
	}

	return currentExperience;
};
