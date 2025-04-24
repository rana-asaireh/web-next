import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {Grid, GridCol} from '@mantine/core';
import JbLabelValueMiniCard from '@/core/ui/components/jb-label-value-mini-card/jb-label-value-mini-card';

const JobseekerOtherInformation = (): React.ReactNode => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('other_information')}>
			<Grid justify="flex-start" align="center">
				{[1, 2, 3, 4, 5, 6].map((index) => (
					<GridCol key={index} span={{md: 6, lg: 4}}>
						<JbLabelValueMiniCard
							label={`label ${index}`}
							value={`value ${index}`}
						/>
					</GridCol>
				))}
			</Grid>
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerOtherInformation;
