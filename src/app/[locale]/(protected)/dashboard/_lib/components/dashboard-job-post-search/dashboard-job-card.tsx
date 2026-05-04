import {Card, Text, Group, Badge, Stack} from '@mantine/core';
import {IDashboardJobCardProps} from '@dashboard/_lib/models/dashboard-job-post-search.interface';
import {IconMapPin, IconCalendar} from '@tabler/icons-react';
import {formatDate} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {useLocale} from 'next-intl';

const DashboardJobCard = ({job, color, t}: IDashboardJobCardProps): React.ReactNode => {
	const locale = useLocale().toUpperCase() as LanguagesAbbreviations;
	const {job_title, expiry_at, city, country, created_at} = job._source;
	const cityName = city?.name_en ?? '';
	const countryName = country?.name_en ?? '';

	return (
		<Card withBorder radius="md" p="sm" mb="xs">
			<Stack gap={4}>
				<Group justify="space-between" wrap="nowrap">
					<Text fw="bold" size="sm" truncate="end" maw="70%">
						{job_title}
					</Text>
					<Badge color={color} variant="light" size="xs">
						{formatDate({dateString: expiry_at, locale})}
					</Badge>
				</Group>
				<Group gap="xs" wrap="nowrap">
					<IconMapPin size={12} color="gray" />
					<Text size="xs" c="dimmed" truncate="end">
						{cityName}
						{cityName && countryName ? t('comma') : ''}
						{countryName}
					</Text>
				</Group>
				<Group gap="xs" wrap="nowrap">
					<IconCalendar size={12} color="gray" />
					<Text size="xs" c="dimmed">
						{t('created_at')}: {formatDate({dateString: created_at, locale})}
					</Text>
				</Group>
			</Stack>
		</Card>
	);
};

export default DashboardJobCard;
