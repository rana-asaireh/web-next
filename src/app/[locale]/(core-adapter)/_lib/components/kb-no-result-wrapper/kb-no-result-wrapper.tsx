'use client';

import React from 'react';
import Image from 'next/image';
import {KbNoResultWrapper as KbNoResultWrapperCore} from '@bloovo/web-core/ui';
import NoResultIcon from '@public/svg/no-result-found.svg';
import {TextProps} from '@mantine/core';

/**
 * No Results Found
 * Displays a message when no results are found
 * @param {React.ReactNode} icon - Custom icon to display (optional)
 * @param {string} background - Background color (optional, default is 'transparent')
 * @returns {React.ReactElement} - Rendered component
 *
 * example usage:
 * < KbNoResultWrapper / >
 * < KbNoResultWrapper icon={<CustomIcon />} background="red" / >
 */

export const KbNoResultWrapper = ({
	icon,
	background,
	label,
	labelSchema
}: {
	icon?: React.ReactNode;
	background?: string;
	label?: string;
	labelSchema?: TextProps;
}): React.ReactElement => {
	const imageIcon = icon ?? <Image src={NoResultIcon} alt="No results" width={152} height={152} priority />;

	return (
		<KbNoResultWrapperCore
			icon={imageIcon}
			background={background || 'transparent'}
			label={label}
			labelSchema={labelSchema || {fw: '500', size: 'lg', c: 'black'}}
			withShadow={false}
		/>
	);
};
