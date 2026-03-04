'use client';

import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbListPrimaryCard, KbTruncatedText} from '@bloovo/web-core/ui';
import useJobseekerCourseDetails from '@graduates/_lib/hooks/courses/use-jobseeker-course-details';
import ApplyCourseButton from '@graduates/_lib/components/jobseeker-courses/apply-course-button';
import {Box, Divider, Flex, Grid, SimpleGrid, Stack, Text, ThemeIcon} from '@mantine/core';
import {IconMapPin} from '@tabler/icons-react';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {useLocale, useTranslations} from 'next-intl';
import React, {ReactNode} from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import JobSeekerCourseDetailsLoading from './job-seeker-course-details-loading';
import {
	getCourseContentSections,
	getCourseScheduleDetails,
	getCourseSidebarFields,
	getCourseTranslationsFields
} from '@graduates/_lib/utils/courses';

const JobSeekerCoursesDetails = (): ReactNode => {
	const t = useTranslations('courses');
	const locale = useLocale();
	const defaultCardProps = {p: 0, bd: 'none', shadow: 'none', bdrs: 'lg'};
	const {isLoading, course} = useJobseekerCourseDetails();
	const {courseTitle, location} = getCourseTranslationsFields({course, locale, t});
	const courseScheduleDetails = getCourseScheduleDetails({course, locale, t});
	const sidebarFields = getCourseSidebarFields({course, locale, t});
	const courseContentSections = getCourseContentSections({course, locale, t});

	return isLoading ? (
		<JobSeekerCourseDetailsLoading />
	) : (
		<>
			<KbBackWithTitle title={t('course_details')} withBack withLocale route={JOBSEEKER_ROUTES.ALL_COURSES} />
			<Stack>
				<KbListPrimaryCard schema={{...defaultCardProps, p: 'md'}}>
					<Box mb="md" maw={{base: '100%', md: '50%'}}>
						<KbTruncatedText
							tooltipText={courseTitle}
							textSchema={{tt: 'capitalize', fw: 'bold', fz: 'lg', c: LAYOUT_COLORS.BLACK}}
						>
							{courseTitle}
						</KbTruncatedText>
						{location && (
							<Flex align="center" gap="xs">
								<IconMapPin size={16} color="var(--mantine-color-gray-6)" />
								<Text fz="sm" c="gray.7">
									{location}
								</Text>
							</Flex>
						)}
					</Box>
					<ApplyCourseButton course={course} />
				</KbListPrimaryCard>

				<SimpleGrid cols={{base: 1, sm: 3}}>
					{courseScheduleDetails.map(({label, value, icon}, index) => {
						return (
							<KbListPrimaryCard key={`${label}-${index}`} schema={{...defaultCardProps, p: 'md'}}>
								<Flex w="100%" align="center" gap="md">
									<ThemeIcon size="md" variant="light">
										{icon}
									</ThemeIcon>
									<Box>
										<Text fw="bold">{label}</Text>
										<Text>{value}</Text>
									</Box>
								</Flex>
							</KbListPrimaryCard>
						);
					})}
				</SimpleGrid>

				<Grid>
					<Grid.Col span={{base: 12, lg: 8}}>
						<Stack gap="md">
							<KbListPrimaryCard schema={defaultCardProps}>
								{courseContentSections.map(({key, value}, index) => (
									<React.Fragment key={`${key}-${index}`}>
										{index > 0 && <Divider />}
										<Box px="md" py="md">
											<Text fw="bold" mb="xs">
												{t(key)}
											</Text>

											<Text fz="sm" c="gray.7">
												{value ?? t('not_available')}
											</Text>
										</Box>
									</React.Fragment>
								))}
							</KbListPrimaryCard>
						</Stack>
					</Grid.Col>

					<Grid.Col span={{base: 12, lg: 4}}>
						<KbListPrimaryCard schema={defaultCardProps}>
							{sidebarFields.map(({label, value}, index) => (
								<React.Fragment key={`${label}-${index}`}>
									{index > 0 && <Divider />}
									<Box px="md" py="md">
										<Text fw="bold" mb="xs">
											{label}
										</Text>
										<Text fz="sm" c="gray.7">
											{value ?? t('not_available')}
										</Text>
									</Box>
								</React.Fragment>
							))}
						</KbListPrimaryCard>
					</Grid.Col>
				</Grid>
			</Stack>
		</>
	);
};

export default JobSeekerCoursesDetails;
