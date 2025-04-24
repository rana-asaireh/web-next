import React from 'react';
import {IJobCardActionButton} from '@core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

export const ActionCardComponent: React.FC<{
	cardSchema: IJobCardActionButton;
}> = ({cardSchema}) => {
	const {name, Component, allowedUserTypes, props} = cardSchema;
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return allowedUserTypes ? (
		isAllowedUserTypeToPerformAction({
			userTypes: allowedUserTypes
		}) && <Component key={name} {...props} />
	) : (
		<Component key={name} {...props} />
	);
};
