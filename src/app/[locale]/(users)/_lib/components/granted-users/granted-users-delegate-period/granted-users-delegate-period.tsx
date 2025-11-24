import {useLocale, useTranslations} from 'next-intl';
import {Group, Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {formatDate} from '@bloovo/web-core/utils';
import {IGrantedUserRecord} from '@users/_lib/models/user-data.interface';

const GrantedUsersDelegatePeriod = ({
	grantedRoles
}: {
	grantedRoles: IGrantedUserRecord;
}): React.ReactNode => {
	const t = useTranslations('granted-users');
	const locale = useLocale();

	const renderDateField = (label: string, value: string): React.ReactNode => (
		<Group gap="xs">
			<Text size="sm" fw={500} c={LAYOUT_COLORS.HEADING}>
				{label}:
			</Text>
			<Text size="sm" fw={500} c={LAYOUT_COLORS.SUB_HEADING}>
				{value}
			</Text>
		</Group>
	);

	const startDate = formatDate({
		dateString: grantedRoles.delegation_from,
		locale
	});

	const endDate = grantedRoles.not_specified
		? t('not_specified')
		: formatDate({
			dateString: grantedRoles.delegation_to,
			locale
		});

	return (
		<Stack gap={4}>
			<Text fw={700} size="sm" c={LAYOUT_COLORS.HEADING}>
				{t('delegate_period')}
			</Text>
			<Group gap="md">
				{renderDateField(t('start_date'), startDate)}
				{renderDateField(t('end_date'), endDate)}
			</Group>
		</Stack>
	);
};

export default GrantedUsersDelegatePeriod;
