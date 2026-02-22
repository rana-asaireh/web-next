import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getCandidateSourceLabel = ({
	candidate,
	t
}: {
	candidate: IGraduateCandidate | undefined;
	t: ITranslateFunction;
}): string => {
	if (!candidate?.uploaded_by) return '';

	const {source, name} = candidate.uploaded_by;

	switch (source) {
		case 'employee_referral':
			return t('candidate_referred_by', {name});
		case 'admin':
			return t('referred_by', {name});
		default:
			return t('registration_form');
	}
};
