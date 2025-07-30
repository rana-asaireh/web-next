import React from 'react';
import {IKbLink, KbLink as KbLinkCore} from '@bloovo/web-core/ui';
import Link from 'next/link';

/**
 * KbLink component.
 *
 * This component renders a link, extending the functionality of a standard anchor tag
 * with features like permission checks and styling options.
 *
 * @param {IKbLink} props - The props for the KbLink component.
 * @returns {React.ReactElement | null} The rendered link component or null if permissions are not met.
 *
 * @example
 * ```tsx

 * <KbLink
 *   href="/admin/settings"
 *   requiredPermissions={['admin.settings.view']}
 *   allowedUserTypes={['ADMIN']}
 * >
 *   Admin Settings
 * </KbLink>
 * ```
 */

export const KbLink = (props: IKbLink): React.ReactElement => {
	return <KbLinkCore {...props} component={Link} />;
};
