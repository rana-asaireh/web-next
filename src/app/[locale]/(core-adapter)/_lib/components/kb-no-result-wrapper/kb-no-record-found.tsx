'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import Image from 'next/image';
import {KbNoResultWrapper as KbNoResultWrapperCore} from '@bloovo/web-core/ui';
import NoRecordIcon from '@public/svg/no-record-found.svg';

/**
 * No Records Found
 * Displays a message when no records are found
 * @param {React.ReactNode} icon - Custom icon to display (optional)
 * @param {string} background - Background color (optional, default is 'transparent')
 * @returns {React.ReactElement} - Rendered component
 *
 * example usage:
 * < KbNoRecordFound / >
 * < KbNoRecordFound icon={<CustomIcon />} background="red" / >
 */

export const KbNoRecordFound = ({
	icon,
	background
}: {
	icon?: React.ReactNode;
	background?: string;
}): React.ReactElement => {
	const t = useTranslations('core');
	const imageIcon = icon ?? (
		<Image
			src={NoRecordIcon}
			alt="No records found"
			width={152}
			height={152}
			priority
		/>
	);

	return (
		<KbNoResultWrapperCore
			icon={imageIcon}
			label={t('no_records_found')}
			background={background || 'transparent'}
			labelSchema={{fw: '500', size: 'lg'}}
			withShadow={false}
		/>
	);
};
