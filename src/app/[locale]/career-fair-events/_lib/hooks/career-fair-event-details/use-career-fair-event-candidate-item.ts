import {useLocale, useTranslations} from 'next-intl';
import {CareerFaiAppliedCandidateSchema} from '@career/_lib/utils/career-fair-applied-candidate-schema';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {JobSeeker} from '@career/_lib/models/candidate-search-list.interface';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/routes.constants';
import {IUseCareerFairEventCandidateItem} from '@career/_lib/models/career-fair-events.interface';

export const useCareerFairEventCandidateItem = (candidateData: JobSeeker): IUseCareerFairEventCandidateItem => {
	const t = useTranslations('career_fair_events');
	const locale = useLocale();
	const {full_name: fullName, profile_picture: profilePicture} = candidateData || {};
	const careerFaiAppliedCandidateSchema = CareerFaiAppliedCandidateSchema({t, candidateData, locale});

	const imageSrc = profilePicture
		? getStreamableFileUrl({
				id: profilePicture,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: true
			})
		: undefined;

	const viewCandidateProfile = () => {
		window.open(CANDIDATE_ROUTES.CANDIDATE_SEARCH_PROFILE(candidateData._id));
	};

	return {
		fullName,
		imageSrc,
		careerFaiAppliedCandidateSchema,
		viewCandidateProfile
	};
};
