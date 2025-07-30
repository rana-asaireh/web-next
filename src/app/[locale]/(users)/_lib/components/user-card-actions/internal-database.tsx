'use client';

import React from 'react';
import {IconChevronsUpRight} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbCardActionButton} from '@bloovo/web-core/ui';

const InternalDatabase = (): React.ReactNode => {
	const handleOnClick = () => {
		//handleOnClick
	};

	return (
		<KbCardActionButton
			color={LAYOUT_COLORS.HEADING}
			icon={IconChevronsUpRight}
			onClick={handleOnClick}
		/>
	);
};

export default InternalDatabase;
