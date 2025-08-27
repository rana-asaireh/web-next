'use client';

import React, {useMemo} from 'react';
import {KbLogo as KbLogoCore, IKbLogo} from '@bloovo/web-core/ui';
import {useRouter} from 'next/navigation';
import {useWebsiteSettings} from '../../../../settings/_lib/hooks/use-website-settings';
import {useLocale} from 'next-intl';
import {IconBuilding} from '@tabler/icons-react';
import {Box} from '@mantine/core';
import classes from './styles/kb-logo.module.css';
import {getLogoUrl} from '@core-adapter/_lib/utils/general';

/**
 * Renders the application logo from the website settings or a specified schema.
 * If the logo is not available, a default icon is displayed.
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
	const locale = useLocale().toLocaleUpperCase();
	const router = useRouter();
	const {settings} = useWebsiteSettings();

	// Get the logo URL from the settings and memoize it
	const logoUrl = useMemo(() => {
		const {logo} = settings || {};

		return getLogoUrl({locale, logo});
	}, [settings]);

	// Define the default schema for the logo
	const defaultSchema =
		schema ||
		({
			src: logoUrl,
			height: 60,
			fit: 'contain'
		} as IKbLogo);

	return (
		<Box className={classes.kbLogo}>
			{logoUrl ? (
				<KbLogoCore schema={defaultSchema} router={router} />
			) : (
				<IconBuilding size={60} />
			)}
		</Box>
	);
};
