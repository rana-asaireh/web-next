import JbDatePreview from '@/core/ui/components/jb-date-preview/jb-date-preview';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IApplicantOtherInformation} from '@users/_lib/models/applicant-data.interface';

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
				<JbDatePreview
					label={t('registration_date')}
					date={new Date(createdAt)}
				/>
			)}
			{applicantOtherInformation?.lastLoginDate && (
				<JbDatePreview
					label={t('last_seen')}
					date={new Date(applicantOtherInformation?.lastLoginDate)}
				/>
			)}
		</Stack>
	);
};

export default CandidateOtherInformation;
