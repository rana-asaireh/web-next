import {getStreamableFileUrl, isNullable} from '@bloovo/web-core/utils';
import {AvatarProps} from '@mantine/core';
import {useEffect, useState} from 'react';

/**
 * Custom hook to manage header help messages.
 * @returns {headerHelpMessageListItems[]} - Array of header help message items.
 */
export const useHeaderMenuAvatar = ({
	profilePicture,
	apiLoading,
	size
}: {
	profilePicture?: string;
	apiLoading: boolean;
	size: number;
}): {
	avatarProps: AvatarProps;
	avatarImageSrc: string | null;
	isLoading: boolean;
	setImageLoading: (loading: boolean) => void;
} => {
	const [imageLoading, setImageLoading] = useState(false);

	const hasUserAvatar = !apiLoading && !isNullable({value: profilePicture});
	const avatarImageSrc = hasUserAvatar
		? getStreamableFileUrl({id: profilePicture})
		: null;

	// Start loading when we get a new image
	useEffect(() => {
		if (hasUserAvatar) {
			setImageLoading(true);
		}
	}, [profilePicture]);

	const isLoading = apiLoading || imageLoading;

	const avatarProps = hasUserAvatar
		? {
			size,
			alt: 'user',
			className: 'cursor-pointer',
			classNames: {image: 'image-fit-cover'}
		}
		: {size};

	return {
		avatarProps,
		avatarImageSrc,
		isLoading,
		setImageLoading
	};
};
