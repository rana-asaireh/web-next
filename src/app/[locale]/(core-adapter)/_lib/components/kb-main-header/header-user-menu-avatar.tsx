'use client';

import React, {ReactNode, useEffect, useState} from 'react';
import {Avatar, Group, Skeleton} from '@mantine/core';
import {IconCaretDown, IconPhotoFilled} from '@tabler/icons-react';
import {miscColorsArray} from '@bloovo/web-core/theme';
import {isNullable} from '@bloovo/web-core/utils';
import {getStreamableFileUrl} from '../../utils/general';

const HeaderUserMenuAvatar = ({
	companyLogo,
	apiLoading
}: {
	companyLogo?: string;
	apiLoading: boolean;
}): ReactNode => {
	const hasCompanyLogo =
		!apiLoading && !!companyLogo && !isNullable({value: companyLogo});
	const avatarImageSrc = hasCompanyLogo
		? getStreamableFileUrl({id: companyLogo})
		: null;
	const [isLoadingImage, setIsLoadingImage] = useState(true);
	const avatarProps = hasCompanyLogo
		? {
			size: 35,
			alt: 'user',
			className: 'cursor-pointer',
			classNames: {image: 'image-fit-cover'}
		}
		: {};

	const AvatarLoading =
		isLoadingImage || (apiLoading && <Skeleton circle></Skeleton>);

	const DefaultAvatarIcon = !hasCompanyLogo &&
		!isLoadingImage &&
		!apiLoading && <IconPhotoFilled size={18} />;

	useEffect(() => {
		if (!hasCompanyLogo) {
			setIsLoadingImage(false);
		}
	}, [hasCompanyLogo]);

	return (
		<Group gap={0}>
			<Avatar
				{...avatarProps}
				src={avatarImageSrc}
				imageProps={{
					onLoad: () => setIsLoadingImage(false),
					onError: () => setIsLoadingImage(false)
				}}
				me="sm"
			>
				{AvatarLoading}
				{DefaultAvatarIcon}
			</Avatar>
			<IconCaretDown
				fill={miscColorsArray[5]}
				size={15}
				color={miscColorsArray[5]}
			/>
		</Group>
	);
};

export default HeaderUserMenuAvatar;
