import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IApplicantOtherInformation} from '@users/_lib/models/applicant-data.interface';
import {KbDatePreview} from '@bloovo/web-core/ui';

const CandidateOtherInformation = ({
	applicantOtherInformation
}: {
	applicantOtherInformation?: IApplicantOtherInformation;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const createdAt = applicantOtherInformation?.createdAt;

	return (
		<Stack gap="sm">
			{createdAt && (
				<KbDatePreview
					label={t('registration_date')}
					date={new Date(createdAt)}
				/>
			)}
			{applicantOtherInformation?.lastLoginDate && (
				<KbDatePreview
					label={t('last_seen')}
					date={new Date(applicantOtherInformation?.lastLoginDate)}
				/>
			)}
		</Stack>
	);
};

export default CandidateOtherInformation;
