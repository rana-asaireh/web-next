import React from 'react';
import {Card, Center} from '@mantine/core';
import {getValidUserPicture} from '@bloovo/web-core/utils';
import {KbUserPicture} from '@bloovo/web-core/ui';
import {StaticImageData} from 'next/image';

const UserPicture = ({
	userPictureData
}: {
	userPictureData?: {
		profilePicture?: string | undefined;
		gender?: string | undefined;
		isLoadingData?: boolean;
		isThumbnail?: boolean;
	};
}): React.ReactNode => {
	const {isLoadingData, profilePicture, gender} = userPictureData || {};
	const srcImage = getValidUserPicture({
		bgFemale: undefined as unknown as StaticImageData,
		bgMale: undefined as unknown as StaticImageData,
		pictureUrl: profilePicture,
		gender
	});

	return (
		<Card withBorder={true} p="0" shadow="0">
			<Center h="160" w="160">
				<KbUserPicture
					userPictureData={{
						srcImage: isLoadingData ? '' : srcImage,
						withDefaultImage: false,
						isLocalImage: !userPictureData?.profilePicture,
						isThumbnail: userPictureData?.isThumbnail
					}}
				/>
			</Center>
		</Card>
	);
};

export default UserPicture;
