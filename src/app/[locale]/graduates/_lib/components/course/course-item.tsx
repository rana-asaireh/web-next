'use client';

import {ReactNode} from 'react';
import {Card, Divider, Flex, SimpleGrid, Stack, Text, Title} from '@mantine/core';
import {ICourseItemProps} from '@graduates/_lib/models/courses.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbPillInfoItem from '@core-adapter/_lib/components/kb-pill-info-item/kb-pill-info-item';
import {COURSES_PERMISSIONS} from '@graduates/_lib/permissions/courses.permissions';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {getCourseInfoFields} from '@graduates/_lib/utils/courses';

const CourseItem = ({course, onEdit, onClickDeleteOrRestore}: ICourseItemProps): ReactNode => {
	const t = useTranslations('courses');
	const locale = useLocale().toUpperCase();
	const {title, course_number, canEdit, deleted} = course ?? {};
	const infoFields = getCourseInfoFields({course, locale, t});

	return (
		<Card radius="md" px={0}>
			<Stack>
				<Flex justify="space-between" align="center" px="md">
					<Stack gap={0}>
						<Text c="gray.7">#{course_number}</Text>
						<Title order={6} c={LAYOUT_COLORS.BLACK}>
							{title ?? t('not_found')}
						</Title>
					</Stack>
					<KbListSecondaryCardActions
						item={{
							...course,
							name: title ?? '',
							canDeleted: !deleted,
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
				</Flex>
				<Divider />
				<Stack px="md">
					<SimpleGrid cols={{base: 1, sm: 2, md: 4}}>
						{infoFields.map(({label, value, icon}: {label: string; value: string; icon: ReactNode}) => (
							<KbPillInfoItem key={label} label={label} value={value} icon={icon} />
						))}
					</SimpleGrid>
				</Stack>
			</Stack>
		</Card>
	);
};

export default CourseItem;
