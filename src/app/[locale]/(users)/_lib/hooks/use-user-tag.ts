import {useTranslations} from 'next-intl';
import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';

export const useUserTag = ({candidate}: {candidate?: IGraduateCandidate}): {sourceLabel: string} => {
	const t = useTranslations('user_tag');

	let sourceLabel = '';
	if (candidate?.uploaded_by) {
		const {source, name} = candidate?.uploaded_by || {};
		if (source === 'employee_referral') {
			sourceLabel = t('candidate_referred_by', {name});
		} else if (source === 'admin') {
			sourceLabel = t('referred_by', {name});
		} else {
			sourceLabel = t('registration_form');
		}
	}

	return {
		sourceLabel
	};
};
