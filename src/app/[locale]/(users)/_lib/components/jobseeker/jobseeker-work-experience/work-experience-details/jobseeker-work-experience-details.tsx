import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {Flex, Group, Stack, Text} from '@mantine/core';
import JobseekerDateFormater from '@users/_lib/components/jobseeker/jobseeker-date-formater/jobseeker-date-formater';

const JobseekerWorkExperienceDetails = ({
	workExperience
}: {
	workExperience: {
		id: string;
		company: string;
		jobTitle: string;
		sector: string;
		functionalArea: string;
		city: string;
		country: string;
		startDate: string;
		endDate: string;
		rolesAndResponsibilities: string[];
		currentlyWorking: boolean;
	};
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
						<Flex>
							<Text size="sm">
								<Text component="span" pe="xs">
									{t('locations')}:
								</Text>
								{workExperience?.city}
							</Text>
							{workExperience?.city &&
								workExperience?.country && (
								<Text size="sm" pe="xs">
									{t('comma')}
								</Text>
							)}
							<Text size="sm">{workExperience?.country}</Text>
						</Flex>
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
