'use client';

import {ReactNode} from 'react';
import {Card, Divider, Flex, SimpleGrid, Stack, Text, Title} from '@mantine/core';
import {ICourseItemProps} from '@graduates/_lib/models/course.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconCalendar, IconMapPin, IconStack} from '@tabler/icons-react';
import KbPillInfoItem from '@core-adapter/_lib/components/kb-pill-info-item/kb-pill-info-item';
import {COURSES_PERMISSIONS} from '@graduates/_lib/permissions/course.permissions';

const CourseItem = ({course, index, onEdit, onDelete}: ICourseItemProps): ReactNode => {
	const t = useTranslations('courses');
	const {title, location_type, country, sector, start_date, canEdit} = course ?? {};

	const infoFields = [
		{
			label: t('location_type'),
			value: location_type ?? t('not_found'),
			icon: <IconMapPin color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('country'),
			value: country?.job_post ?? t('not_found'),
			icon: <IconStack color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('sector'),
			value: sector?.job_post ?? t('not_found'),
			icon: <IconStack color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('start_date'),
			value: start_date ? new Date(start_date).toLocaleDateString() : t('not_found'),
			icon: <IconCalendar color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		}
	];

	return (
		<Card radius="md" px={0}>
			<Stack>
				<Flex justify="space-between" align="center" px="md">
					<Stack gap={0}>
						<Text c="gray.7">#{String(index + 1).padStart(2, '0')}</Text>
						<Title order={6} c={LAYOUT_COLORS.BLACK}>
							{title ?? t('not_found')}
						</Title>
					</Stack>
					<KbListSecondaryCardActions
						item={{
							...course,
							name: title ?? '',
							canDeleted: true,
							canEdit: canEdit ?? true
						}}
						actionsModalSchema={{
							submitLabel: t('submit')
						}}
						t={t}
						requiredPermissions={{
							add: [],
							deleteRestore: COURSES_PERMISSIONS.canDeleteCourse().requiredPermissions ?? [],
							edit: COURSES_PERMISSIONS.canUpdateCourse().requiredPermissions ?? []
						}}
						onClickEditButton={async () => onEdit(course)}
						onClickDeleteButton={async () => onDelete(course)}
					/>
				</Flex>
				<Divider />
				<Stack px="md">
					<SimpleGrid cols={{base: 1, sm: 2, md: 4}}>
						{infoFields.map(({label, value, icon}) => (
							<KbPillInfoItem key={label} label={label} value={value} icon={icon} />
						))}
					</SimpleGrid>
				</Stack>
			</Stack>
		</Card>
	);
};

export default CourseItem;
