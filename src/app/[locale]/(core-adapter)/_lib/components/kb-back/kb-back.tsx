'use client';

import React from 'react';
import {useRouter} from 'next/navigation';
import {KbBack as KbBackCore} from '@bloovo/web-core/ui';

/**
 * KbBackWrapper is a React component that provides a back navigation button.
 *
 * @param {object} props - The properties for the component.
 * @param {string} [props.title] - The title to display next to the back arrow. Defaults to a translated "back" string.
 * @param {string} [props.route] - The specific route to navigate to when the back arrow is clicked. If not provided, it navigates to the previous page in the browser history.
 * @returns {ReactNode} The `KbBack` component.
 *
 * @example
 * // Basic usage with default "Back" title and browser back navigation
 * <KbBack />
 */

export const KbBack = ({
	title,
	route
}: {
	title: string;
	route: string;
}): React.ReactElement => {
	return <KbBackCore title={title} route={route} router={useRouter()} />;
};
