'use client';

import {ReactNode} from 'react';
import {Card, Divider, Flex, SimpleGrid, Stack, Text, Title} from '@mantine/core';
import {ICourseItemProps} from '@graduates/_lib/models/course.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconChartBar, IconClock, IconStack, IconWorld} from '@tabler/icons-react';
import KbPillInfoItem from '@core-adapter/_lib/components/kb-pill-info-item/kb-pill-info-item';

const CourseItem = ({course, index, onEdit, onDelete}: ICourseItemProps): ReactNode => {
	const t = useTranslations('courses');
	const {category, level, duration, language, courseTitle, canEdit} = course ?? {};

	const contactFields = [
		{
			label: t('category'),
			value: category,
			icon: <IconStack color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('level'),
			value: level,
			icon: <IconChartBar color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('duration'),
			value: duration,
			icon: <IconClock color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('language'),
			value: language,
			icon: <IconWorld color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		}
	];

	return (
		<Card radius="md" px={0}>
			<Stack>
				<Flex justify="space-between" align="center" px="md">
					<Stack gap={0}>
						<Text c="gray.7">#{String(index + 1).padStart(2, '0')}</Text>
						<Title order={6} c={LAYOUT_COLORS.BLACK}>
							{courseTitle}
						</Title>
					</Stack>
					<KbListSecondaryCardActions
						item={{
							...course,
							canDeleted: true,
							canEdit: canEdit ?? true
						}}
						actionsModalSchema={{
							submitLabel: t('submit')
						}}
						t={t}
						requiredPermissions={{add: [], deleteRestore: [], edit: []}} // TODO: Permissions will be updated later
						onClickEditButton={async () => onEdit(course)}
						onClickDeleteButton={async () => onDelete(course)}
					/>
				</Flex>
				<Divider />
				<Stack px="md">
					<SimpleGrid cols={{base: 1, sm: 2, md: 4}}>
						{contactFields.map(({label, value, icon}) => (
							<KbPillInfoItem key={label} label={label} value={value} icon={icon} />
						))}
					</SimpleGrid>
				</Stack>
			</Stack>
		</Card>
	);
};

export default CourseItem;
