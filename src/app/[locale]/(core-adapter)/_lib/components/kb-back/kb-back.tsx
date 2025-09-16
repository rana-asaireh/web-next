'use client';

import React from 'react';
import {useRouter} from 'next/navigation';
import {KbBack as KbBackCore} from '@bloovo/web-core/ui';
import {IconArrowLeft} from '@tabler/icons-react';
import {Flex} from '@mantine/core';

/**
 * KbBackWrapper is a React component that provides a back navigation button.
 *
 * @param {object} props - The properties for the component.
 * @param {string} [props.route] - The specific route to navigate to when the back arrow is clicked. If not provided, it navigates to the previous page in the browser history.
 * @returns {ReactNode} The `KbBack` component.
 *
 * @example
 * // Basic usage with default "Back" title and browser back navigation
 * <KbBack />
 */

export const KbBack = ({route}: {route?: string}): React.ReactElement => {
	return (
		<KbBackCore route={route} router={useRouter()}>
			<Flex
				bg="white"
				h="35"
				w="40"
				align="center"
				justify="center"
				bd="1px solid misc.2"
				bdrs="md"
			>
				<IconArrowLeft />
			</Flex>
		</KbBackCore>
	);
};
