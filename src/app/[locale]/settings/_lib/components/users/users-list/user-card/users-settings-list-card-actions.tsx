import React, {ReactNode} from 'react';
import {useSettingsUsersListCardActions} from '../../hooks/use-users-list-card-actions';
import {ISettingsUser} from '@settings/_lib/models/settings.users.interface';
import {KbListSecondaryCardActions} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useTranslations} from 'next-intl';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';

const UsersSettingsListCardActions = ({
	user
}: {
	user: ISettingsUser;
}): ReactNode => {
	const t = useTranslations('settings_users_list');
	const {
		requiredPermissions,
		hasPermission,
		isAllowedUserTypeToPerformAction,
		handleUserListAction,
		getModalTranslations
	} = useSettingsUsersListCardActions({user});

	return (
		<KbListSecondaryCardActions
			requiredPermissions={requiredPermissions}
			allowedUserTypes={[]}
			item={{
				...user,
				canDeleted: !user?.deleted,
				canRestore: user?.deleted,
				type: 'User',
				name: user.full_name,
				translations: {
					EN: {name: user.full_name},
					AR: {name: user.full_name}
				}
			}}
			t={getModalTranslations as ITranslateFunction}
			onClickDeleteButton={({actionType, item: _item}) =>
				handleUserListAction({actionType})
			}
			onClickEditButton={({item: _item}) =>
				handleUserListAction({actionType: 'edit'})
			}
			hasPermission={hasPermission}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
			actionsModalSchema={{
				closeIcon: true,
				footer: (props) => (
					<KbModalFooter
						{...props}
						modalSchema={{
							...props.modalSchema,
							submitLabel: t('submit'),
							closeLabel: t('close'),
							type: 'danger'
						}}
					/>
				),
				size: 'md'
			}}
		/>
	);
};

export default UsersSettingsListCardActions;
