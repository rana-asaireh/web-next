import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {Grid, GridCol} from '@mantine/core';
import JbLabelValueMiniCard from '@/core/ui/components/jb-label-value-mini-card/jb-label-value-mini-card';

const JobseekerPersonalInformation: React.FC<{
	personalInformation: {label: string; value: string}[];
}> = ({personalInformation}) => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('personal_information')}>
			<Grid justify="flex-start" align="center" gutter="sm">
				{personalInformation.map(({label, value}) => (
					<GridCol key={label} span={{md: 6, lg: 4}}>
						<JbLabelValueMiniCard label={t(label)} value={value} />
					</GridCol>
				))}
			</Grid>
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerPersonalInformation;
