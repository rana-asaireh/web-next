'use client';

import {Card, Text, Group, Badge, Stack} from '@mantine/core';
import {DashboardJobCardProps} from '@dashboard/_lib/models/dashboard-job-post-search.interface';
import {IconMapPin, IconCalendar} from '@tabler/icons-react';
import {useDashboardLocale} from '@dashboard/_lib/hooks/use-dashboard-locale';
import {formatDate} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';

const DashboardJobCard = ({job, color, t}: DashboardJobCardProps): React.ReactNode => {
	const locale = useDashboardLocale() as LanguagesAbbreviations;
	const source = job._source;

	return (
		<Card withBorder radius="md" p="sm" mb="xs">
			<Stack gap={4}>
				<Group justify="space-between" wrap="nowrap">
					<Text fw="bold" size="sm" truncate="end" maw="70%">
						{source.job_title}
					</Text>
					<Badge color={color} variant="light" size="xs">
						{formatDate({dateString: source.expiry_at, locale})}
					</Badge>
				</Group>
				<Group gap="xs" wrap="nowrap">
					<IconMapPin size={12} color="gray" />
					<Text size="xs" c="dimmed" truncate="end">
						{source.city?.name_en ?? ''}
						{source.city?.name_en && source.country?.name_en ? ', ' : ''}
						{source.country?.name_en ?? ''}
					</Text>
				</Group>
				<Group gap="xs" wrap="nowrap">
					<IconCalendar size={12} color="gray" />
					<Text size="xs" c="dimmed">
						{t('created_at')}: {formatDate({dateString: source.created_at, locale})}
					</Text>
				</Group>
			</Stack>
		</Card>
	);
};

export default DashboardJobCard;
