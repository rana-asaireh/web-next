import React from 'react';
import JbUserPicture from '@core/ui/components/jb-user-picture/jb-user-picture';
import {Card, Center} from '@mantine/core';
import {getValidUserPicture} from '@core/utils/general';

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
	const srcImage = getValidUserPicture({pictureUrl: profilePicture, gender});

	return (
		<Card withBorder={true} p="0" shadow="0">
			<Center h="160" w="160">
				<JbUserPicture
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
