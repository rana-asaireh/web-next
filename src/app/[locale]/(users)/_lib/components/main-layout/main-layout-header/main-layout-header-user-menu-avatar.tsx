'use client';

import React, {ReactNode, useEffect, useState} from 'react';
import {Avatar, Group, Skeleton} from '@mantine/core';
import {IconCaretDown, IconPhotoFilled} from '@tabler/icons-react';
import {getStreamableFileUrl} from '@core/utils/files';
import {isNullable} from '@core/utils/general';
import {miscColorsArray} from '@/core/ui/theme/constants';

const MainLayoutHeaderUserMenuAvatar = ({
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
			size: 48,
			alt: 'user',
			className: 'cursor-pointer',
			classNames: {image: 'image-fit-contain'}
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
			>
				{AvatarLoading}
				{DefaultAvatarIcon}
			</Avatar>
			<IconCaretDown size={18} color={miscColorsArray[5]} />
		</Group>
	);
};

export default MainLayoutHeaderUserMenuAvatar;
