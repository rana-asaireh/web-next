'use client';

import React from 'react';
import {IconBrandYoutube} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbCardActionButton} from '@bloovo/web-core/ui';

const ShowVideoProfile = (): React.ReactNode => {
	const handleOnClick = () => {
		//handleOnClick
	};

	return (
		<KbCardActionButton
			color={LAYOUT_COLORS.HEADING}
			icon={IconBrandYoutube}
			onClick={handleOnClick}
		/>
	);
};

export default ShowVideoProfile;
