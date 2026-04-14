'use client';

import {ReactNode} from 'react';
import {Box, Card, Divider, Flex, SimpleGrid, Stack, Text} from '@mantine/core';
import {ICourseItemProps} from '@graduates/_lib/models/courses.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbPillInfoItem from '@core-adapter/_lib/components/kb-pill-info-item/kb-pill-info-item';
import {COURSES_PERMISSIONS} from '@graduates/_lib/permissions/courses.permissions';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {getCourseInfoFields} from '@graduates/_lib/utils/courses';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {COURSES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {KbTruncatedText} from '@bloovo/web-core/ui';

const CourseItem = ({course, onEdit, onClickDeleteOrRestore}: ICourseItemProps): ReactNode => {
	const t = useTranslations('courses');
	const locale = useLocale().toUpperCase();
	const {_id, basic_details, job_code, canEdit, applicants_count, deleted} = course ?? {};
	const {title} = basic_details ?? {};
	const infoFields = getCourseInfoFields({course, locale, t});

	return (
		<KbLink href={COURSES_ROUTES.COURSE_APPLICATION({id: _id})}>
			<Card radius="md" px={0}>
				<Stack>
					<Flex justify="space-between" align="center" px="md">
						<Stack gap={0} maw={{base: '60%', sm: '85%'}}>
							<Text c="gray.7">#{job_code}</Text>
							<KbTruncatedText
								textSchema={{c: LAYOUT_COLORS.BLACK, fw: 'bold'}}
								tooltipText={title ?? t('not_found')}
							>
								{title ?? t('not_found')}
							</KbTruncatedText>
						</Stack>
						<Box
							onClick={(e) => {
								e.stopPropagation();
								e.preventDefault();
							}}
						>
							<KbListSecondaryCardActions
								item={{
									...course,
									name: title ?? '',
									canDeleted: !deleted && !applicants_count,
									canRestore: !!deleted,
									canEdit: canEdit ?? true
								}}
								actionsModalSchema={{
									submitLabel: t('submit')
								}}
								itemTitle={title}
								t={t}
								requiredPermissions={{
									add: [],
									deleteRestore: COURSES_PERMISSIONS.canDeleteCourse().requiredPermissions ?? [],
									edit: COURSES_PERMISSIONS.canViewUpdateCoursePage().requiredPermissions ?? []
								}}
								onClickEditButton={async () => onEdit(course)}
								onClickDeleteButton={async ({actionType}: {actionType: string}) =>
									onClickDeleteOrRestore({actionType: actionType as ActionType, course})
								}
							/>
						</Box>
					</Flex>
					<Divider />
					<Stack px="md">
						<SimpleGrid cols={{base: 1, sm: 2, lg: 4}}>
							{infoFields.map(({label, value, icon}: {label: string; value: string; icon: ReactNode}) => (
								<KbPillInfoItem key={label} label={label} value={value} icon={icon} />
							))}
						</SimpleGrid>
					</Stack>
				</Stack>
			</Card>
		</KbLink>
	);
};

export default CourseItem;
