'use client';

import React from 'react';
import {useRouter} from 'next/navigation';
import {KbBack as KbBackCore} from '@bloovo/web-core/ui';
import {useScreen} from '@bloovo/web-core/hooks';
import {IconArrowLeft} from '@tabler/icons-react';
import {ActionIcon, Group, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

/**
 * KbBackWrapper is a React component that provides a back navigation button.
 *
 * @param {object} props - The properties for the component.
 * @param {boolean} [props.withLocale=false] - A flag indicating whether to include the locale in the route.
 * @param {string} [props.route] - The specific route to navigate to when the back arrow is clicked. If not provided, it navigates to the previous page in the browser history.
 * @returns {ReactNode} The `KbBack` component.
 *
 * @example
 * // Basic usage with default "Back" title and browser back navigation
 * <KbBack />
 */

export const KbBack = ({route, withLocale = false}: {route?: string; withLocale?: boolean}): React.ReactElement => {
	const t = useTranslations('core');
	const {isMediumScreen} = useScreen();
	const iconSize = isMediumScreen ? 20 : 22;
	const redirectTo = withLocale && route ? getRouteWithLocale({route}) : route;

	return (
		<KbBackCore route={redirectTo} router={useRouter()}>
			<ActionIcon.Group>
				<ActionIcon component="div" variant="linkOutline" size="lg" radius="md" w="fit-content">
					<Group p={{base: 'md', md: 0}} gap="xs" align="center" c="black">
						<IconArrowLeft size={iconSize} />
						{isMediumScreen && <Text>{t('back')}</Text>}
					</Group>
				</ActionIcon>
			</ActionIcon.Group>
		</KbBackCore>
	);
};
