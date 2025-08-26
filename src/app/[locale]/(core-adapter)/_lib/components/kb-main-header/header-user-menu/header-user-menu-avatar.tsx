'use client';

import React, {ReactNode, useEffect, useState} from 'react';
import {Avatar, Group, Skeleton} from '@mantine/core';
import {IconCaretDown, IconUserFilled} from '@tabler/icons-react';
import {miscColorsArray} from '@bloovo/web-core/theme';
import {isNullable, getStreamableFileUrl} from '@bloovo/web-core/utils';

const HeaderUserMenuAvatar = ({
	companyLogo,
	apiLoading,
	withArrow = true,
	size = 35
}: {
	companyLogo?: string;
	apiLoading: boolean;
	withArrow?: boolean;
	size?: number;
}): ReactNode => {
	const [imageLoading, setImageLoading] = useState(false);

	const hasCompanyLogo = !apiLoading && !isNullable({value: companyLogo});
	const avatarImageSrc = hasCompanyLogo
		? getStreamableFileUrl({id: companyLogo})
		: null;

	// Start loading when we get a new image
	useEffect(() => {
		if (hasCompanyLogo) {
			setImageLoading(true);
		}
	}, [companyLogo]);

	const isLoading = apiLoading || imageLoading;

	const avatarProps = hasCompanyLogo
		? {
			size,
			alt: 'user',
			className: 'cursor-pointer',
			classNames: {image: 'image-fit-cover'}
		}
		: {size};

	return (
		<Group gap={0}>
			<Avatar
				{...avatarProps}
				src={avatarImageSrc}
				imageProps={{
					onLoad: () => setImageLoading(false),
					onError: () => setImageLoading(false)
				}}
				me="sm"
			>
				{isLoading ? (
					<Skeleton circle />
				) : (
					<IconUserFilled
						size={size - 10}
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
