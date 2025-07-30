import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Flex, Group, Stack, Text} from '@mantine/core';
import JobseekerDateFormater from '@users/_lib/components/jobseeker/jobseeker-date-formater/jobseeker-date-formater';
import {IFormattedWorkExperience} from '@users/_lib/models/jobseeker.interface';
import {getUserFullAddress} from '@bloovo/web-core/utils';

const JobseekerWorkExperienceDetails = ({
	workExperience
}: {
	workExperience: IFormattedWorkExperience;
}): React.ReactNode => {
	const t = useTranslations('job_seeker');

	return (
		<Flex
			c={LAYOUT_COLORS.SUB_HEADING}
			justify="space-between"
			direction={{base: 'column', lg: 'row'}}
			wrap={{base: 'wrap', lg: 'nowrap'}}
		>
			<JobseekerProfileCardWrapper
				title={`${t('work_experience_title')}: ${workExperience?.jobTitle}`}
				size="sm"
			>
				<Group align="stretch" justify="space-between">
					<Stack gap={0}>
						<Text size="sm">
							<Text component="span" pe="xs">
								{t('work_experience_company')}:
							</Text>
							{workExperience?.company}
						</Text>
						<Text size="sm">
							<Text component="span" pe="xs">
								{t('work_experience_functional_area')}:
							</Text>
							{workExperience?.functionalArea}
						</Text>
						<Text size="sm">
							<Text component="span" pe="xs">
								{t('work_experience_sector')}:
							</Text>
							{workExperience?.sector}
						</Text>
						<Text size="sm">
							<Text component="span" pe="xs">
								{t('locations')}:
							</Text>
							{getUserFullAddress({
								country: workExperience?.country,
								city: workExperience?.city,
								t
							}) || ' - '}
						</Text>
					</Stack>
				</Group>
			</JobseekerProfileCardWrapper>
			<JobseekerDateFormater
				isPresent={workExperience.currentlyWorking}
				endDate={workExperience?.endDate}
				startDate={workExperience?.startDate}
			/>
		</Flex>
	);
};

export default JobseekerWorkExperienceDetails;
