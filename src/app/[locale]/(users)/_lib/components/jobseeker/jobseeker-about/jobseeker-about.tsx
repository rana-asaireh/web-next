import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbNoResult} from '@bloovo/web-core/ui';

const JobseekerAbout = ({about}: {about?: string}): React.ReactNode => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('about')}>
			<Stack gap="lg" c={LAYOUT_COLORS.SUB_HEADING} ps="sm">
				{about ? (
					<Text size="sm" className="pre-wrap break-word">
						{about}
					</Text>
				) : (
					<KbNoResult label={t('no_available_data')} />
				)}
			</Stack>
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerAbout;
