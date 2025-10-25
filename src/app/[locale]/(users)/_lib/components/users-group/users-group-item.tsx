import {useLocale, useTranslations} from 'next-intl';
import {IconUser} from '@tabler/icons-react';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {useUserGroupActions} from '@users/_lib/hooks/users-group/use-users-group-actions';
import {ReactNode} from 'react';
import {USERS_GROUP_PERMISSIONS} from '@settings/_lib/permissions/settings.users-group.permissions';
import {formatCreatedOn} from '@users/_lib/utils/users-group/users-group';
import {Locale} from '@/i18n/i18n-config';
import {IUserGroupItemProps} from '@users/_lib/models/users-group/users-group.interface';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';

export function UserGroupItem({
	userGroup,
	queryString,
	onEditClick
}: IUserGroupItemProps): ReactNode {
	const t = useTranslations('settings.users_group');
	const locale = useLocale() as Locale;
	const {userFullData} = useCurrentUserContext();
	const {onSubmit} = useUserGroupActions({queryString});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<KbListSecondaryCard
			item={userGroup as unknown as IKbListCardItem}
			icon={<IconUser size={24} />}
			title={userGroup.name}
			actionsModalSchema={{type: 'danger'}}
			subTitle={formatCreatedOn({
				date: userGroup?.created_at,
				locale,
				t
			})}
			allowedUserTypes={
				USERS_GROUP_PERMISSIONS.canViewUsersGroupSettings({
					user: userFullData as IUserFullData
				}).allowedUserTypes!
			}
			t={t}
			onClickEditButton={onEditClick}
			onClickDeleteButton={({item, actionType}) =>
				onSubmit({
					formValue: item,
					actionType: actionType as ActionsType
				})
			}
			hasPermission={hasPermission}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
			withBorder={true}
		/>
	);
}
