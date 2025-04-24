'use client';

import React, {useState, useEffect} from 'react';
import {Box, ThemeIcon} from '@mantine/core';
import NextImage from 'next/image';
import {IconPhotoFilled} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {IJbUserPicture} from '@core/ui/components/jb-user-picture/models/jb-user-picture.interface';
import {getStreamableFileUrl} from '@core/utils/files';
import {Image} from '@mantine/core';

const JbUserPicture: React.FC<IJbUserPicture> = ({
	userPictureData,
	iconSize = 100
}) => {
	const [userPictureUrl, setUserPictureUrl] = useState<string | null>(null);
	const [isImageError, setIsImageError] = useState<boolean>(false);
	const [isLoadingPictureUrl, setIsPictureUrl] = useState<boolean>();

	const {
		srcImage,
		isLocalImage,
		withDefaultImage = true,
		isThumbnail = false
	} = userPictureData || {};
	const fetchUserPictureUrl = async () => {
		if (srcImage) {
			setIsPictureUrl(true);
			setUserPictureUrl(
				getStreamableFileUrl({id: srcImage, isThumbnail})
			);
		}
	};

	useEffect(() => {
		if (srcImage && !isLocalImage) {
			fetchUserPictureUrl();
		} else if (srcImage && isLocalImage) {
			setUserPictureUrl(srcImage);
			setIsPictureUrl(false);
		}
	}, [srcImage, isLocalImage]);

	return (
		<Box>
			{userPictureUrl && !isImageError && (
				<Image
					src={userPictureUrl}
					className="image-fit-contain"
					alt="Profile"
					fill
					onError={() => setIsImageError(true)}
					component={NextImage}
				/>
			)}
			{((!userPictureUrl && withDefaultImage && !isLoadingPictureUrl) ||
				isImageError) && (
				<ThemeIcon
					color={LAYOUT_COLORS.DEFAULT_AVATAR_BG}
					size={iconSize}
					variant="subtle"
					data-testid="user-image"
				>
					<IconPhotoFilled size={iconSize} />
				</ThemeIcon>
			)}
		</Box>
	);
};

export default JbUserPicture;
