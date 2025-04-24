import React from 'react';
import {ActionIcon, ThemeIcon, Tooltip} from '@mantine/core';
import {IJbCardActionButton} from '@core/ui/components/jb-card-action-button/models/jb-card-action-button.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

const JbCardActionButton = ({
	icon,
	color,
	tooltipTitle,
	loading,
	permissions,
	allowedUserTypes,
	onClick
}: IJbCardActionButton): React.ReactNode => {
	const Icon = icon;
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return !permissions ||
		isAllowedUserTypeToPerformAction({
			userTypes: allowedUserTypes as string[]
		}) ||
		hasPermission({
			requiredPermissions: permissions as string[]
		}) ? (
			<Tooltip
				radius="xs"
				label={tooltipTitle}
				withArrow
				disabled={!tooltipTitle}
			>
				<ActionIcon
					loading={loading}
					variant="linkOutline"
					onClick={onClick}
					size="md"
				>
					<ThemeIcon variant="subtle" color={color}>
						<Icon size={17} data-testid="jb-icon" />
					</ThemeIcon>
				</ActionIcon>
			</Tooltip>
		) : null;
};

export default JbCardActionButton;
