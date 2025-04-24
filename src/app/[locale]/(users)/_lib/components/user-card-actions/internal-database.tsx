'use client';

import React from 'react';
import {IconChevronsUpRight} from '@tabler/icons-react';
import JbCardActionButton from '@core/ui/components/jb-card-action-button/jb-card-action-button';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const InternalDatabase = (): React.ReactNode => {
	const handleOnClick = () => {
		//handleOnClick
	};

	return (
		<JbCardActionButton
			color={LAYOUT_COLORS.HEADING}
			icon={IconChevronsUpRight}
			onClick={handleOnClick}
		/>
	);
};

export default InternalDatabase;
