import {ITranslateFunction} from '@bloovo/web-core/models';
import {UploadedBy} from '@users/_lib/models/user.interface';

export const getCandidateSourceLabel = ({uploadedBy, t}: {uploadedBy?: UploadedBy; t: ITranslateFunction}): string => {
	if (!uploadedBy) return '';
	const {source, name} = uploadedBy;
	const sourceMessageMap: Record<string, () => string> = {
		employee_referral: () => t('candidate_referred_by', {name}),
		admin: () => t('referred_by', {name})
	};

	return sourceMessageMap[source]?.() ?? t('registration_form');
};
