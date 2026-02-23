'use client';

import React, {ReactNode} from 'react';
import {Card, Center, Box} from '@mantine/core';
import {KbImage} from '@bloovo/web-core/ui';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {IconUserFilled} from '@tabler/icons-react';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

const GraduateUserPicture = ({profilePicture}: {profilePicture?: string}): ReactNode => {
	const imageSrc = profilePicture
		? getStreamableFileUrl({
				id: profilePicture,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: true
			})
		: undefined;
	const IconUser = <IconUserFilled size={40} color="var(--mantine-color-primary-filled)" />;

	return (
		<Card withBorder={true} p="0" shadow="0" bg="var(--mantine-color-gray-1)">
			<Center h="184" w="184">
				<Box>
					{imageSrc ? (
						<KbImage
							schema={{
								defaultIcon: IconUser,
								width: 184,
								height: 184,
								src: imageSrc,
								fit: 'cover',
								withBorder: true,
								radius: 'md'
							}}
						/>
					) : (
						IconUser
					)}
				</Box>
			</Center>
		</Card>
	);
};

export default GraduateUserPicture;
