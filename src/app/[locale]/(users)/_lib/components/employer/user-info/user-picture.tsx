import React from 'react';
import {Card, Center} from '@mantine/core';
import bgMale from '@public/images/bg/male.webp';
import bgFemale from '@public/images/bg/female.webp';
import {getValidUserPicture} from '@bloovo/web-core/utils';
import {KbUserPicture} from '@bloovo/web-core/ui';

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
		bgFemale,
		bgMale,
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
