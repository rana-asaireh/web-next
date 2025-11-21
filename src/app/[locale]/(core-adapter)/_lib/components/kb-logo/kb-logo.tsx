'use client';

import Image from 'next/image';
import React from 'react';
import {IKbLogo} from '@bloovo/web-core/ui';
import {useRouter} from 'next/navigation';
import {IconBuilding} from '@tabler/icons-react';
import {Flex} from '@mantine/core';
import classes from './styles/kb-logo.module.css';
import {useKbLogo} from './hooks/use-kb-logo';
import {useLocale} from 'next-intl';

/**
 * Renders the application logo from the website settings or a specified schema.
 * If the logo is not available, a default icon is displayed.
 * @param {IKbLogo} [props.schema] - Optional configuration for the logo image.
 * @returns {JSX.Element} The logo image component.
 *
 * @example
 * ```tsx
 * <KbLogo schema={{ height: 50, width: 150 }} />
 * ```
 */

export const KbLogo = ({schema}: {schema?: IKbLogo}): React.ReactElement => {
	const {logoUrl, defaultSchema} = useKbLogo({schema});
	const router = useRouter();
	const locale = useLocale();

	return (
		<Flex align="center" className={classes.kbLogo}>
			{logoUrl ? (
				<Image
					{...defaultSchema}
					src={logoUrl}
					alt="Kb Logo"
					className="image-fit-contain"
					onClick={(e) => {
						e.preventDefault();
						router.push(`/${locale}`);
					}}
				/>
			) : (
				<IconBuilding size={60} />
			)}
		</Flex>
	);
};
