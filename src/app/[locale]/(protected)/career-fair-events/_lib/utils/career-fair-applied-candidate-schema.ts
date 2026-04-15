import {ITranslateFunction} from '@bloovo/web-core/models';
import {ICareerFairInfoItem} from '@career/_lib/models/career-fair-events.interface';
import {CareerFairEvents, JobSeeker} from '@career/_lib/models/candidate-search-list.interface';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const CareerFaiAppliedCandidateSchema = ({
	t,
	candidateData,
	locale
}: {
	t: ITranslateFunction;
	candidateData: JobSeeker;
	locale: string;
}): ICareerFairInfoItem[] => {
	return [
		{
			title: t('email'),
			value: candidateData.email
		},
		{
			title: t('mobile_number'),
			value: candidateData.mobile_number || t('not_available')
		},
		{
			title: t('nationality'),
			value:
				getFieldTranslation({
					field: candidateData.nationality,
					locale,
					translationKey: 'job_seeker'
				}) || t('not_available')
		},
		{
			title: t('gender'),
			value:
				getFieldTranslation({
					field: candidateData.gender,
					locale,
					translationKey: 'job_seeker'
				}) || t('not_available')
		},
		{
			title: t('experience_level'),
			value:
				getFieldTranslation({
					field: candidateData.experience_level,
					locale,
					translationKey: 'job_seeker'
				}) || t('not_available')
		},
		{
			title: t('field_of_study'),
			value:
				candidateData.career_fair_events
					?.filter(
						({field_of_study: fieldOfStudy, career_fair_event: careerFairEventId}: CareerFairEvents) =>
							fieldOfStudy && careerFairEventId === careerFairEventId
					)
					?.map((careerFairEvents: CareerFairEvents) =>
						getFieldTranslation({
							field: careerFairEvents.field_of_study,
							locale,
							translationKey: 'job_seeker'
						})
					)
					.join(t('comma')) || t('not_available')
		},
		{
			title: t('registered_date'),
			value: formatDate({locale, dateString: candidateData.created_at})
		}
	];
};

export const getCareerFaiAppliedCandidateFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'experience_level',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'experience_level',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'gender',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'gender',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'nationality',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'nationality',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			placeholder: t('enter'),
			isDebounced: true,
			filterConfig: {accordianLabel: 'name', isFilterInput: true}
		},
		{
			inputType: INPUT_TYPE.PHONE,
			name: 'phone_number',
			isDebounced: true,
			filterConfig: {accordianLabel: 'phone_number', isFilterInput: true}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'email',
			placeholder: t('enter'),
			isDebounced: true,
			filterConfig: {accordianLabel: 'email', isFilterInput: true}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'fields_of_study',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'fields_of_study',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'registration_date_from',
			placeholder: t('select'),
			isDebounced: true,
			outputDateFormatPattern: 'YYYY-MM-DD',
			filterConfig: {accordianLabel: 'registration_date_from', isFilterInput: true}
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'registration_date_to',
			placeholder: t('select'),
			isDebounced: true,
			outputDateFormatPattern: 'YYYY-MM-DD',
			filterConfig: {accordianLabel: 'registration_date_to', isFilterInput: true}
		}
	];
};
