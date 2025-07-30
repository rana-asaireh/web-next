import React from 'react';
import {KbLogo as KbLogoCore, IKbLogo} from '@bloovo/web-core/ui';
import {useRouter} from 'next/navigation';

/**
 * Renders the application logo.
 *
 * @param {object} props - The component props.
 * @param {IKbLogo} [props.schema] - Optional configuration for the logo image.
 * @returns {JSX.Element} The logo image component.
 *
 * @example
 * ```tsx
 * <KbLogo schema={{ height: 50, width: 150 }} />
 * ```
 */

export const KbLogo = ({schema}: {schema?: IKbLogo}): React.ReactElement => {
	return <KbLogoCore schema={schema} router={useRouter()} />;
};
