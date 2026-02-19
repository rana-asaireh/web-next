'use client';

import React, {ReactNode} from 'react';
import {ThemeIcon, Card, Center, Box} from '@mantine/core';
import {KbImage} from '@bloovo/web-core/ui';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {IconPhotoFilled} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

const GraduateUserPicture = ({profilePicture}: {profilePicture?: string}): ReactNode => {
	const imageSrc = profilePicture
		? getStreamableFileUrl({
				id: profilePicture,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: true
			})
		: undefined;

	return (
		<Card withBorder={true} p="0" shadow="0">
			<Center h="173" w="173">
				<Box>
					{imageSrc ? (
						<KbImage
							schema={{
								width: 173,
								height: 173,
								src: imageSrc,
								fit: 'cover',
								withBorder: true,
								radius: 'md'
							}}
						/>
					) : (
						<ThemeIcon
							color={LAYOUT_COLORS.DEFAULT_AVATAR_BG}
							size={100}
							variant="subtle"
							data-testid="user-image"
						>
							<IconPhotoFilled size={100} />
						</ThemeIcon>
					)}
				</Box>
			</Center>
		</Card>
	);
};

export default GraduateUserPicture;
