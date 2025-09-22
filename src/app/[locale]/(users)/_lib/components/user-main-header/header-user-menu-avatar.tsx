'use client';

import React, {ReactNode} from 'react';
import {Avatar, Group, Skeleton} from '@mantine/core';
import {IconCaretDown, IconUserFilled} from '@tabler/icons-react';
import {miscColorsArray} from '@bloovo/web-core/theme';
import {useHeaderMenuAvatar} from './hooks/use-header-user-menu-avatar';

const HeaderUserMenuAvatar = ({
	profilePicture,
	isApiLoading,
	withArrow = true,
	size = 35
}: {
	profilePicture?: string;
	isApiLoading: boolean;
	withArrow?: boolean;
	size?: number;
}): ReactNode => {
	const {avatarProps, avatarImageSrc, isLoading, setImageLoading} =
		useHeaderMenuAvatar({profilePicture, isApiLoading, size});

	return (
		<Group gap={0}>
			<Avatar
				{...avatarProps}
				src={avatarImageSrc}
				imageProps={{
					onLoad: () => setImageLoading(false),
					onError: () => setImageLoading(false)
				}}
				me={withArrow ? 'sm' : undefined}
			>
				{isLoading ? (
					<Skeleton circle />
				) : (
					<IconUserFilled
						size={size - 8}
						color="var(--mantine-color-primary-filled)"
					/>
				)}
			</Avatar>
			{withArrow && (
				<IconCaretDown
					fill={miscColorsArray[5]}
					size={15}
					color={miscColorsArray[5]}
				/>
			)}
		</Group>
	);
};

export default HeaderUserMenuAvatar;
