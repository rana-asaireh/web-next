import {useCallback, useMemo} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useDisclosure} from '@mantine/hooks';
import {
	IUseUsersListCardBadgesOptions,
	IUseUsersListCardBadgesReturn,
	IUserBadgeItem
} from '@settings/_lib/models/settings.users.interface';

export const useUsersListCardBadges = ({
	data,
	variant
}: IUseUsersListCardBadgesOptions): IUseUsersListCardBadgesReturn => {
	const locale = useLocale();
	const t = useTranslations('settings_users_list');
	const [
		showViewDetailsModal,
		{open: openViewDetails, close: closeViewDetails}
	] = useDisclosure(false);

	const getChipTitle = useCallback(
		(chipData: IUserBadgeItem) => {
			const {fixed, name} = chipData;

			return fixed
				? (getFieldTranslation({field: chipData, locale}) as string) ||
						name ||
						''
				: name || '';
		},
		[locale]
	);

	const dataToDisplay = useMemo(() => data.slice(0, 3), [data]);
	const hasMore = useMemo(() => data.length > 3, [data.length]);

	const setShowViewDetailsModal = useCallback(
		(opened: boolean) => (opened ? openViewDetails() : closeViewDetails()),
		[openViewDetails, closeViewDetails]
	);

	const modalTitle = t(
		variant === 'roles' ? 'user_roles_title' : 'org_structures_title'
	);

	return {
		showViewDetailsModal,
		setShowViewDetailsModal,
		openViewDetails,
		closeViewDetails,
		data,
		dataToDisplay,
		hasMore,
		getChipTitle,
		modalTitle
	};
};
