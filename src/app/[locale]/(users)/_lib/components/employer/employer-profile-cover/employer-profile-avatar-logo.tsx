'use client';

import React from 'react';
import JbUserPicture from '@core/ui/components/jb-user-picture/jb-user-picture';
import {Center} from '@mantine/core';
import useFetchEmployerData from '@users/_lib/hooks/use-fetch-employer-data';

const EmployerProfileAvatarLogo = (): React.ReactNode => {
	const {employerData} = useFetchEmployerData();

	return (
		<Center h="100%">
			<JbUserPicture
				userPictureData={{srcImage: employerData?.companyLogo}}
				height="100%"
			/>
		</Center>
	);
};

export default EmployerProfileAvatarLogo;
