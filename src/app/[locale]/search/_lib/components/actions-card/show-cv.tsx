'use client';

import React from 'react';
import {IconFileCv} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbCardActionButton} from '@bloovo/web-core/ui';

const ShowCv = (): React.ReactNode => {
	const handleOnClick = () => {
		//handleOnClick
	};

	return (
		<KbCardActionButton
			color={LAYOUT_COLORS.HEADING}
			icon={IconFileCv}
			onClick={handleOnClick}
		/>
	);
};

export default ShowCv;
