import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {Flex, Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import JobseekerDateFormater from '@users/_lib/components/jobseeker/jobseeker-date-formater/jobseeker-date-formater';
import {IFormattedEducationInformation} from '@users/_lib/models/jobseeker.interface';
import {KbNoResult} from '@bloovo/web-core/ui';
import {getUserFullAddress} from '@bloovo/web-core/utils';

const JobseekerEducation = ({
	educationInformation
}: {
	educationInformation: IFormattedEducationInformation[];
}): React.ReactNode => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('education')}>
			{educationInformation?.length ? (
				educationInformation?.map((education) => {
					return (
						<Stack
							key={education?.id}
							c={LAYOUT_COLORS.SUB_HEADING}
							gap={0}
						>
							<Flex
								justify="space-between"
								direction={{base: 'column', lg: 'row'}}
								wrap={{base: 'wrap', lg: 'nowrap'}}
							>
								{education.isHighSchool ? (
									<Text size="sm">
										<Text component="span" pe="xs">
											{t('education_qualification')}:
										</Text>
										{education?.educationalQualification}
									</Text>
								) : (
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
											{t('education_university')}:
										</Text>
										{education?.university}
									</Text>
								)}
								<JobseekerDateFormater
									isPresent={education.currentlyStudying}
									endDate={education?.endDate}
									startDate={education?.startDate}
								/>
							</Flex>
							{!education?.isHighSchool && (
								<>
									<Text size="sm">
										<Text component="span" pe="xs">
											{t('education_field_of_study')}:
										</Text>
										{education?.fieldOfStudy}
									</Text>
									<Text size="sm">
										<Text component="span" pe="xs">
											{t('education_qualification')}:
										</Text>
										{education?.educationalQualification}
									</Text>
								</>
							)}
							<Text size="sm">
								<Text component="span" pe="xs">
									{t('locations')}:
								</Text>
								{getUserFullAddress({
									country: education?.country,
									city: education?.city,
									t
								}) || ' - '}
							</Text>

							<Flex>
								<Text size="sm" component="span" pe="xs">
									{t('grade')}:
								</Text>
								<Text size="sm">{education?.grade}</Text>
								{education?.grade &&
									education?.gradingSystem && (
									<Text size="sm">/</Text>
								)}
								<Text size="sm">
									{education?.gradingSystem}
								</Text>
							</Flex>
						</Stack>
					);
				})
			) : (
				<KbNoResult label={t('no_available_data')} />
			)}
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerEducation;
