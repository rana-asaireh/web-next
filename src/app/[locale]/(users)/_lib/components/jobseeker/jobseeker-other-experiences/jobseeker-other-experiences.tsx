import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import JbNoResult from '@core/ui/components/jb-no-result-found/jb-no-result';
import {IFormattedOtherExperience} from '@users/_lib/models/jobseeker.interface';
import {Flex, Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import JobseekerDateFormater from '@users/_lib/components/jobseeker/jobseeker-date-formater/jobseeker-date-formater';

const JobseekerOtherExperiences = ({
	otherExperiences
}: {
	otherExperiences: IFormattedOtherExperience[];
}): React.ReactNode => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('other_experiences')}>
			{otherExperiences?.length ? (
				otherExperiences?.map((otherExperience) => {
					return (
						<Flex key={otherExperience?._id} w="100%">
							<Stack
								c={LAYOUT_COLORS.SUB_HEADING}
								gap={0}
								w="100%"
							>
								<Flex
									justify="space-between"
									direction={{base: 'column', lg: 'row'}}
									wrap={{base: 'wrap', lg: 'nowrap'}}
								>
									<Text
										size="sm"
										fw="bold"
										pb="xs"
										c={LAYOUT_COLORS.HEADING}
									>
										<Text
											fw="bold"
											component="span"
											pe="xs"
										>
											{t('title')}:
										</Text>
										{otherExperience?.title}
									</Text>
									<JobseekerDateFormater
										endDate={otherExperience?.endDate}
										startDate={otherExperience?.startDate}
									/>
								</Flex>
								<Text size="sm">
									<Text component="span" pe="xs">
										{t('other_experience_institute_name')}:
									</Text>
									{otherExperience?.instituteName}
								</Text>
								<Flex>
									<Text size="sm">
										<Text component="span" pe="xs">
											{t('locations')}:
										</Text>
										{otherExperience?.city}
									</Text>
									{otherExperience?.city &&
										otherExperience?.country && (
										<Text size="sm" pe="xs">
											{t('comma')}
										</Text>
									)}
									<Text size="sm">
										{otherExperience?.country}
									</Text>
								</Flex>
							</Stack>
						</Flex>
					);
				})
			) : (
				<JbNoResult label={t('no_available_data')} />
			)}
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerOtherExperiences;
