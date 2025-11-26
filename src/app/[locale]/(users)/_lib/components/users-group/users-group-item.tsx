import {useLocale, useTranslations} from 'next-intl';
import {IconUser} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useUserGroupActions} from '@users/_lib/hooks/users-group/use-users-group-actions';
import {ReactNode} from 'react';
import {formatCreatedOn} from '@users/_lib/utils/users-group/users-group';
import {Locale} from '@/i18n/i18n-config';
import {IUserGroupItemProps} from '@users/_lib/models/users-group/users-group.interface';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';
import {USERS_GROUP_PERMISSIONS} from '@settings/_lib/permissions/settings.users-group.permissions';

export function UserGroupItem({
	userGroup,
	queryString,
	onEditClick
}: IUserGroupItemProps): ReactNode {
	const t = useTranslations('users_group');
	const locale = useLocale() as Locale;
	const {onSubmit} = useUserGroupActions({queryString});

	return (
		<KbListSecondaryCard
			item={{
				...userGroup,
				canDeleted: !userGroup?.deleted,
				canRestore: userGroup?.deleted
			}}
			icon={<IconUser size={24} />}
			title={userGroup.name}
			actionsModalSchema={{
				type: 'danger',
				closeLabel: t('close'),
				submitLabel: t('submit')
			}}
			subTitle={formatCreatedOn({
				date: userGroup?.created_at,
				locale,
				t
			})}
			allowedUserTypes={[]}
			t={t}
			onClickEditButton={onEditClick}
			onClickDeleteButton={({item, actionType}) =>
				onSubmit({
					formValue: item,
					actionType: actionType as ActionsType
				})
			}
			requiredPermissions={{
				add: [],
				edit: USERS_GROUP_PERMISSIONS.canEditUserGroup()
					.requiredPermissions!,
				deleteRestore:
					USERS_GROUP_PERMISSIONS.canDeleteRestoreUserGroup()
						.requiredPermissions!
			}}
			withBorder={true}
		/>
	);
}
