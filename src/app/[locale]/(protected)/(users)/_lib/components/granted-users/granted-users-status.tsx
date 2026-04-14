import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {Box} from '@mantine/core';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useTranslations} from 'next-intl';

const getDefaultOptions = ({t}: {t: ITranslateFunction}) => [
	{id: 'active', value: 'active', label: t('active')},
	{id: 'inactive', value: 'inactive', label: t('inactive')}
];

const GrantedUsersStatus = (): React.ReactNode => {
	const t = useTranslations('settings');

	return (
		<Box
			w={{
				base: '100%',
				sm: '50%',
				md: 166
			}}
			miw={100}
		>
			<DropdownStatusSearch
				revalidateApiKey={`${ADMIN_USERS_APIS.GET_USERS_LIST}?is_delegated=true`}
				name="filter"
				options={getDefaultOptions({t})}
			/>
		</Box>
	);
};

export default GrantedUsersStatus;
