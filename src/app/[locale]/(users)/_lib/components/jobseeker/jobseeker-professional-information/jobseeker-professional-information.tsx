import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {Grid, GridCol} from '@mantine/core';
import {KbLabelValueMiniCard} from '@bloovo/web-core/ui';

const JobseekerProfessionalInformation: React.FC<{
	professionalInformation: {label: string; value: string}[];
}> = ({professionalInformation}) => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('professional_information')}>
			<Grid justify="flex-start" align="center" gutter="sm">
				{professionalInformation.map(({label, value}) => (
					<GridCol key={label} span={{md: 6, lg: 4}}>
						<KbLabelValueMiniCard label={t(label)} value={value} />
					</GridCol>
				))}
			</Grid>
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerProfessionalInformation;
