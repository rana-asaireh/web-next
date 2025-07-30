'use client';

import React from 'react';
import {Center} from '@mantine/core';
import useFetchEmployerData from '@users/_lib/hooks/use-fetch-employer-data';
import {KbUserPicture} from '@bloovo/web-core/ui';

const EmployerProfileAvatarLogo = (): React.ReactNode => {
	const {employerData} = useFetchEmployerData();

	return (
		<Center h="100%">
			<KbUserPicture
				userPictureData={{srcImage: employerData?.companyLogo}}
				height="100%"
			/>
		</Center>
	);
};

export default EmployerProfileAvatarLogo;
