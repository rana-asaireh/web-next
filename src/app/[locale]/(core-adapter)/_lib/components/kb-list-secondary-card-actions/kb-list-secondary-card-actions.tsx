import {
	IKbListSecondaryCardActions,
	KbListSecondaryCardActions as KbListSecondaryCardActionsCore
} from '@bloovo/web-core/ui';
import React from 'react';
import {KbModalFooter} from '../kb-modal/kb-modal-footer';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {useTranslations} from 'next-intl';

/**
 * `KbListSecondaryCardActions` is a wrapper component for the base `KbListSecondaryCardActionsCore`.
 * It integrates with `useLoggedInUserPermissions` to automatically handle permissions and user type checks for actions on a secondary card.
 * This component simplifies the process of displaying actions like edit or delete by abstracting away the permission logic.

 * @param {Omit<IKbListSecondaryCardActions, 'hasPermission' | 'isAllowedUserTypeToPerformAction'>} props - The component props, excluding permission-related props which are handled internally.
 *
 * @returns {React.ReactElement} The rendered KbListSecondaryCardActions component.
 */
export const KbListSecondaryCardActions = ({
	actionsModalSchema,
	allowedUserTypes = [],
	t,
	onClickDeleteButton,
	...props
}: Omit<
	IKbListSecondaryCardActions,
	'hasPermission' | 'isAllowedUserTypeToPerformAction' | 'allowedUserTypes'
> & {allowedUserTypes?: string[]}): React.ReactElement => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const tLabels = useTranslations('core');

	return (
		<KbListSecondaryCardActionsCore
			actionsModalSchema={{
				...actionsModalSchema,
				footer: (modalProps) => (
					<KbModalFooter
						{...modalProps}
						modalSchema={{
							submitLabel: tLabels('confirm'),
							closeLabel: tLabels('close'),
							type: 'danger',
							...actionsModalSchema
						}}
					/>
				),
				size: 'md',
				titleSize: 'lg'
			}}
			hasPermission={hasPermission}
			allowedUserTypes={allowedUserTypes}
			t={t}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
			wrapperRadius="lg"
			onClickDeleteButton={onClickDeleteButton ?? undefined}
			{...props}
		/>
	);
};
