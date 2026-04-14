import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {getStreamableFileUrl, isNullable} from '@bloovo/web-core/utils';
import {AvatarProps} from '@mantine/core';
import {useEffect, useState} from 'react';

/**
 * Custom hook to manage the state and properties of the user avatar in the main header.
 *
 * @param {string} [params.profilePicture] - The ID of the user's profile picture.
 * @param {boolean} params.isApiLoading - Flag indicating if the API request for user data is in progress.
 * @param {number} params.size - The size of the avatar.
 * @returns {{
 * 	avatarProps: AvatarProps;
 * 	avatarImageSrc: string | null;
 * 	isLoading: boolean;
 * 	setImageLoading: (loading: boolean) => void;
 * }} The state and props for the avatar component.
 */
export const useHeaderMenuAvatar = ({
	profilePicture,
	isApiLoading,
	size
}: {
	profilePicture?: string;
	isApiLoading: boolean;
	size: number;
}): {
	avatarProps: AvatarProps;
	avatarImageSrc: string | null;
	isLoading: boolean;
	setImageLoading: (loading: boolean) => void;
} => {
	const [imageLoading, setImageLoading] = useState(false);
	const hasUserAvatar = !isApiLoading && !isNullable({value: profilePicture});
	const avatarImageSrc = hasUserAvatar
		? getStreamableFileUrl({
				id: profilePicture,
				fileApiConfig: FILE_API_CONFIG
			})
		: null;

	// Start loading when we get a new image
	useEffect(() => {
		if (hasUserAvatar) {
			setImageLoading(true);
		}
	}, [hasUserAvatar, profilePicture]);

	const isLoading = isApiLoading || imageLoading;

	const avatarProps = hasUserAvatar
		? {
				size,
				alt: 'user',
				className: 'cursor-pointer',
				classNames: {image: 'image-fit-fill'}
			}
		: {size};

	return {
		avatarProps,
		avatarImageSrc,
		isLoading,
		setImageLoading
	};
};
