import {useLocale, useTranslations} from 'next-intl';
import {IconUser} from '@tabler/icons-react';
import {IUserGroupItemProps} from '@users/_lib/models/user-group.interface';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {USER_GROUPS_PERMISSIONS} from '@settings/_lib/permissions/settings.user-groups.permissions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {useUserGroupActions} from '@users/_lib/hooks/use-user-group-actions';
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
	const {handleDeleteOrRestore} = useUserGroupActions({queryString});
	const locale = useLocale();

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

	//TODO: move to hook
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
