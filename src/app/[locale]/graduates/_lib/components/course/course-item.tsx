'use client';

import {ReactNode} from 'react';
import {Card, Divider, Flex, SimpleGrid, Stack, Text, Title} from '@mantine/core';
import {ICourseItemProps} from '@graduates/_lib/models/course.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import CourseContactDetailsItem from '../course-contact-details-item/course-contact-details-item';
import {IconChartBar, IconClock, IconStack, IconWorld} from '@tabler/icons-react';

const CourseItem = ({course, index, onEdit, onDelete}: ICourseItemProps): ReactNode => {
	const t = useTranslations('course');

	const contactFields = [
		{
			label: t('category'),
			value: course.category,
			icon: <IconStack color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('level'),
			value: course.level,
			icon: <IconChartBar color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('duration'),
			value: course.duration,
			icon: <IconClock color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('language'),
			value: course.language,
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
							{course.courseTitle}
						</Title>
					</Stack>
					<KbListSecondaryCardActions
						item={{
							...course,
							canDeleted: true,
							canEdit: course.canEdit ?? true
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
				<Flex justify="space-between" align="center" px="md">
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('org_structure')}
						</Title>
						<Text c="gray.7">{course.provider}</Text>
					</Stack>
					{!!course.applicantsCount && (
						<Card radius="md" bg="var(--mantine-color-primary-2)" px="lg" py="sm">
							<Flex align="center" gap="sm">
								<Text fw="500">{course.applicantsCount}</Text>
								<Text fz="sm">{t('no_of_applicants')}</Text>
							</Flex>
						</Card>
					)}
				</Flex>
				<Stack px="md">
					<Divider />
					<SimpleGrid cols={{base: 1, sm: 2, md: 4}}>
						{contactFields.map(({label, value, icon}) => (
							<CourseContactDetailsItem key={label} label={label} value={value} icon={icon} />
						))}
					</SimpleGrid>
				</Stack>
			</Stack>
		</Card>
	);
};

export default CourseItem;
