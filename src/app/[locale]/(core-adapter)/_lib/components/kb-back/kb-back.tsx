'use client';

import React from 'react';
import {useRouter} from 'next/navigation';
import {KbBack as KbBackCore} from '@bloovo/web-core/ui';
import {useScreen} from '@bloovo/web-core/hooks';
import {IconArrowLeft} from '@tabler/icons-react';
import {Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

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
	const t = useTranslations('core');
	const {isMediumScreen} = useScreen();
	const iconSize = isMediumScreen ? 20 : 22;

	return (
		<KbBackCore
			route={getRouteWithLocale({route: route as string})}
			router={useRouter()}
		>
			<Flex
				bg="white"
				h={{base: '30', md: '40'}}
				w={{base: '70', md: '40'}}
				align="center"
				justify="center"
				bd="1px solid misc.2"
				bdrs="md"
			>
				<IconArrowLeft size={iconSize} />
				{isMediumScreen && <Text size="sm">{t('back')}</Text>}
			</Flex>
		</KbBackCore>
	);
};
