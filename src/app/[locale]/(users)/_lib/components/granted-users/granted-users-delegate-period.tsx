import {useLocale, useTranslations} from 'next-intl';
import {Flex, Group, Stack, Text} from '@mantine/core';
import {formatDate} from '@bloovo/web-core/utils';
import {IGrantedUserRecord} from '@users/_lib/models/granted-users.interface';

const DateField = (label: string, value: string): React.ReactNode => (
	<Flex gap="xs">
		<Text size="sm" fw={500} c="misc.5">
			{label}:
		</Text>
		<Text size="sm" fw={500} c="misc.4">
			{value}
		</Text>
	</Flex>
);

const GrantedUsersDelegatePeriod = ({
	grantedRoles
}: {
	grantedRoles: IGrantedUserRecord;
}): React.ReactNode => {
	const t = useTranslations('granted_users');
	const locale = useLocale();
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
			<Text fw={700} size="sm" c="misc.5">
				{t('delegate_period')}
			</Text>
			<Group gap="md">
				{DateField(t('start_date'), startDate)}
				{DateField(t('end_date'), endDate)}
			</Group>
		</Stack>
	);
};

export default GrantedUsersDelegatePeriod;
