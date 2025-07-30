import {mutate} from 'swr';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobDoc} from '@jobs/_lib/models/job-doc';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {ITranslatedEntity, Variant} from '@bloovo/web-core/ui';
import {getDataTranslation, formatFloatNumber} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const revalidateProcessLogs = ({
	applicationId
}: {
	applicationId: string;
}): void => {
	mutate(
		`${HIRING_PROCESS_API_LINKS.PROCESS_LOGS}`.replace(
			'{application-id}',
			applicationId
		)
	);
};

export const revalidateOffersList = async ({
	applicationId,
	currentStageId
}: {
	applicationId: string;
	currentStageId: string;
}): Promise<void> => {
	await mutate(
		`${HIRING_PROCESS_API_LINKS.OFFERS_LIST}?jobApplication=${applicationId}&stage=${currentStageId}`
	);
};

export const getOfferLettersSideCardData = ({
	applicant,
	jobPost,
	locale,
	t
}: {
	applicant: IApplicant | null;
	jobPost: IJobDoc | null;
	locale: string;
	t: ITranslateFunction;
}): {label: string; value: string}[] => {
	const jobInformation = jobPost?.jobInformation;

	return [
		{
			label: t('city'),
			value: getDataTranslation({
				field: jobInformation?.city as ITranslatedEntity,
				defaultValue: jobInformation?.city?.name || ' - ',
				locale
			})
		},
		{
			label: t('country'),
			value: getDataTranslation({
				field: jobInformation?.country as ITranslatedEntity,
				defaultValue: jobInformation?.country?.name || ' - ',
				locale
			})
		},
		{
			label: t('candidate_nationality'),
			value: getDataTranslation({
				field: applicant?.nationality as ITranslatedEntity,
				defaultValue: applicant?.nationality?.name || ' - ',
				locale
			})
		},
		{
			label: t('expected_monthly_salary'),
			value: applicant?.expectedMonthSalary
				? formatFloatNumber({
					value: applicant.expectedMonthSalary
				})
				: ' - '
		}
	];
};

export const getButtonVariant = ({
	currentType,
	offerType
}: {
	currentType: string;
	offerType: string;
}): Variant => (offerType === currentType ? 'filled' : 'default');
