import {ReactNode} from 'react';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {KbProtectedButton as KbProtectedButtonCore} from '@bloovo/web-core/ui';

/**
 * KbProtectedButton is a wrapper component that conditionally renders its children
 * based on the current user's permissions or user type.
 *
 * @param {Object} props - The component props.
 * @param {string[]} [props.requiredPermissions] - A list of permissions required to render the children.
 * @param {string[]} [props.allowedUserTypes] - A list of allowed user types permitted to see the children.
 * @param {ReactNode} props.children - The child components to render if access is allowed.
 *
 * @returns {ReactNode|null} - Returns the children if the user has appropriate permissions or is of an allowed type, otherwise null.
 */
export const KbProtectedButton = ({
	requiredPermissions,
	allowedUserTypes,
	children
}: {
	requiredPermissions?: string[];
	allowedUserTypes?: string[];
	children: ReactNode;
}): ReactNode | null => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<KbProtectedButtonCore
			requiredPermissions={requiredPermissions}
			allowedUserTypes={allowedUserTypes}
			hasPermission={hasPermission}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
		>
			{children}
		</KbProtectedButtonCore>
	);
};

export default KbProtectedButton;
