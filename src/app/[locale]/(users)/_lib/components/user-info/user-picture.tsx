import React, {ReactNode} from 'react';
import {Avatar, Center, Flex} from '@mantine/core';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {KbImage} from '@bloovo/web-core/ui';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IconUserFilled} from '@tabler/icons-react';
import {useScreen} from '@bloovo/web-core/hooks';

const UserPicture = ({profilePicture}: {profilePicture?: string}): ReactNode => {
	const imageSrc = profilePicture
		? getStreamableFileUrl({
				id: profilePicture,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: true
			})
		: undefined;
	const IconUser = <IconUserFilled size={40} color="var(--mantine-color-primary-filled)" />;

	const {isSmallScreen} = useScreen();
	const {containerH, containerW} = isSmallScreen
		? {containerH: 116, containerW: 108}
		: {containerH: 232, containerW: 216};
	const innerH = containerH - 16;
	const innerW = containerW - 16;

	return (
		<Flex p="sm" bd="1px solid gray.3" bdrs="md" h={containerH} w={containerW}>
			{imageSrc ? (
				<Center bdrs="sm">
					<KbImage
						schema={{
							defaultIcon: IconUser,
							width: innerW,
							height: innerH,
							src: imageSrc,
							fit: 'contain',
							radius: 'md'
						}}
					/>
				</Center>
			) : (
				<Avatar w={innerW} h={innerH} radius="sm">
					{IconUser}
				</Avatar>
			)}
		</Flex>
	);
};

export default UserPicture;
