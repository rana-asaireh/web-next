import {ReactNode} from 'react';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {KbProtected as KbProtectedCore} from '@bloovo/web-core/ui';

/**
 * KbProtected is a wrapper component that conditionally renders its children
 * based on the current user's permissions, roles or user type.
 *
 * @param {Object} props - The component props.
 * @param {string[]} [props.requiredPermissions] - A list of permissions required to render the children.
 * @param {string[]} [props.requiredRoles] - A list of roles required to render the children.
 * @param {string[]} [props.allowedUserTypes] - A list of allowed user types permitted to see the children.
 * @param {ReactNode} props.children - The child components to render if access is allowed.
 * @param {boolean} [props.isVisible] - Optional flag to explicitly control visibility.
 *
 * @returns {ReactNode|null} - Returns the children if the user has appropriate permissions or is of an allowed type or if isVisible is set to true; otherwise, returns null.
 */
export const KbProtected = ({
	requiredPermissions,
	requiredRoles,
	allowedUserTypes,
	isVisible,
	children
}: {
	requiredPermissions?: string[];
	requiredRoles?: string[];
	allowedUserTypes?: string[];
	isVisible?: boolean;
	children: ReactNode;
}): ReactNode | null => {
	const {hasPermission, hasRole, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	// If isVisible is explicitly true → just return the children directly

	if (isVisible) {
		return <>{children}</>;
	}

	return (
		<>
			<KbProtectedCore
				requiredPermissions={requiredPermissions}
				requiredRoles={requiredRoles}
				allowedUserTypes={allowedUserTypes}
				hasPermission={hasPermission}
				hasRole={hasRole}
				isAllowedUserTypeToPerformAction={
					isAllowedUserTypeToPerformAction
				}
			>
				{children}
			</KbProtectedCore>
		</>
	);
};

export default KbProtected;
