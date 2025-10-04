import {useLocale, useTranslations} from 'next-intl';
import {IconUser} from '@tabler/icons-react';
import {IUserGroupItemProps} from '@users/_lib/models/user-group.interface';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {USER_GROUPS_PERMISSIONS} from '@settings/_lib/permissions/settings.user-groups.permissions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import useUserGroupItemActions from '@users/_lib/hooks/use-user-group-item-actions';
import {ReactNode} from 'react';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {formatDate} from '@bloovo/web-core/utils';

export function UserGroupItem({
	userGroup,
	queryString,
	onEditClick
}: IUserGroupItemProps): ReactNode {
	const t = useTranslations('settings.user_groups');

	const {userFullData} = useCurrentUserContext();
	const {handleDeleteOrRestore} = useUserGroupItemActions({t, queryString});
	const locale = useLocale();

	const requiredPermissions = {
		add: [USER_PERMISSIONS.USER_GROUP_CREATE],
		edit: [USER_PERMISSIONS.USER_GROUP_UPDATE],
		deleteRestore: [USER_PERMISSIONS.USER_GROUP_DELETE]
	};

	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const createdOn = userGroup?.created_at
		? t('created_on', {
			date: formatDate({
				dateString: userGroup.created_at,
				locale: locale as LanguagesAbbreviations
			})
		})
		: '';
	const userGroupData = {
		...userGroup,
		canDeleted: USER_GROUPS_PERMISSIONS.canDeleteUserGroup({
			user: userFullData as IUserFullData,
			userGroup
		}).isVisible,
		canRestore: USER_GROUPS_PERMISSIONS.canRestoreUserGroup({
			user: userFullData as IUserFullData,
			userGroup
		}).isVisible
	};

	return (
		<KbListSecondaryCard
			item={userGroupData as unknown as IKbListCardItem}
			icon={<IconUser size={24} />}
			title={userGroup.name}
			actionsModalSchema={{type: 'danger'}}
			subTitle={createdOn}
			requiredPermissions={requiredPermissions}
			allowedUserTypes={
				USER_GROUPS_PERMISSIONS.canViewUserGroupsSettingsPage({
					user: userFullData as IUserFullData
				}).allowedUserTypes!
			}
			t={t}
			onClickEditButton={onEditClick}
			onClickDeleteButton={handleDeleteOrRestore}
			hasPermission={hasPermission}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
			withBorder={true}
		/>
	);
}
