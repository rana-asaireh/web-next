import React, {ReactNode} from 'react';
import {Center, Flex} from '@mantine/core';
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
	const {h, w} = isSmallScreen ? {h: 116, w: 108} : {h: 232, w: 216};

	return (
		<Flex p="sm" bd="1px solid gray.3" bdrs="md" h={h} w={w}>
			{imageSrc ? (
				<Center bg={'gray.1'} bdrs="sm">
					<KbImage
						schema={{
							defaultIcon: IconUser,
							width: w - 16,
							height: h - 16,
							src: imageSrc,
							fit: 'contain',
							radius: 'md'
						}}
					/>
				</Center>
			) : (
				<Center bg={'gray.1'} bdrs="sm" w={w - 16} h={h - 16}>
					{IconUser}
				</Center>
			)}
		</Flex>
	);
};

export default UserPicture;
