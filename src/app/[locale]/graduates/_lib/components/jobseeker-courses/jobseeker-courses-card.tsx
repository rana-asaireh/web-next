'use client';

import {KbButton, KbListPrimaryCard, KbTruncatedText} from '@bloovo/web-core/ui';
import {formatDate} from '@bloovo/web-core/utils';
import {KbPillInfoItem} from '@core-adapter/_lib/components/kb-pill-info-item/kb-pill-info-item';
import {Box, Divider, Flex, SimpleGrid, Stack, Text} from '@mantine/core';
import {useRouter} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {ICourse, IJobseekerCourseCardProps} from '@graduates/_lib/models/courses.interface';
import {getCourseInfoFields, getCourseTranslationsFields} from '@graduates/_lib/utils/courses';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {COURSES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const JobseekerCourseCard = ({course}: IJobseekerCourseCardProps): ReactNode => {
	const t = useTranslations('courses');
	const locale = useLocale();
	const router = useRouter();
	const {_id, extra_details, created_at} = course ?? {};
	const {expiry_date} = extra_details ?? {};
	const infoFields = getCourseInfoFields({course, locale, t});
	const {courseTitle, location} = getCourseTranslationsFields({course: course as unknown as ICourse, locale, t});

	const handleViewAndApply = (): void => {
		handleRouting({router, targetUrl: COURSES_ROUTES.DETAILS(_id), withLocale: true});
	};

	return (
		<KbLink href={getRouteWithLocale({route: COURSES_ROUTES.DETAILS(_id)})}>
			<KbListPrimaryCard schema={{p: 0, bd: 'none', shadow: 'none', bdrs: 'lg'}}>
				<Stack gap="sm">
					<Stack gap="sm" p="md">
						<KbTruncatedText
							tooltipText={courseTitle}
							textSchema={{tt: 'capitalize', fw: 'bold', fz: 'md', c: LAYOUT_COLORS.BLACK}}
						>
							{courseTitle}
						</KbTruncatedText>
						<Flex
							justify="space-between"
							align="flex-start"
							gap="sm"
							direction={{base: 'column', sm: 'row'}}
						>
							<Box miw="20%">
								{location && (
									<Text fz="sm" c="gray.7">
										{location}
									</Text>
								)}
								<Text fz="sm" c="gray.7">
									{t('posted_on', {date: formatDate({dateString: created_at, locale})})}
								</Text>
								{expiry_date && (
									<Text fz="sm" c="gray.7">
										{t('closes_on', {date: formatDate({dateString: expiry_date, locale})})}
									</Text>
								)}
							</Box>
							<SimpleGrid w={{base: '100%', sm: '80%'}} cols={{base: 2, xl: 4}} spacing="md">
								{infoFields.map(({label, value, icon}) => (
									<KbPillInfoItem key={label} label={label} value={value} icon={icon} />
								))}
							</SimpleGrid>
						</Flex>
					</Stack>
					<Divider mb="sm" />
					<Box px="md" pb="md">
						<KbButton
							schema={{
								label: t('view_and_apply'),
								fullWidth: false
							}}
							onClick={handleViewAndApply}
						/>
					</Box>
				</Stack>
			</KbListPrimaryCard>
		</KbLink>
	);
};

export default JobseekerCourseCard;
