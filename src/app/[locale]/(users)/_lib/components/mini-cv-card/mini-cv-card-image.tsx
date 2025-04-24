import {Box, Overlay} from '@mantine/core';
import Image from 'next/image';
import MiniCvCardImageText from './mini-cv-card-image-text';
import {useLocale} from 'next-intl';

import {getValidUserPicture, isNullable} from '@core/utils/general';
import {
	IProfileImageOverlayData,
	IUserProfilePictureData
} from '@users/_lib/models/applicant-data.interface';

const MiniCvCardImage = ({
	profilePictureData,
	profileImageOverlayData
}: {
	profilePictureData?: IUserProfilePictureData;
	profileImageOverlayData?: IProfileImageOverlayData;
}): React.ReactNode => {
	const locale = useLocale();

	const {gender, pictureUrl, isLoadingPictureUrl, isLoadingData} =
		profilePictureData || {};

	let profilePicture = undefined;
	if (
		!isNullable({value: isLoadingPictureUrl}) &&
		!isNullable({value: isLoadingData}) &&
		!isLoadingPictureUrl &&
		!isLoadingData
	) {
		profilePicture = getValidUserPicture({pictureUrl, gender});
	}

	return (
		<Box pos="relative">
			<Box h="310" w="340">
				{profilePicture && (
					<Image
						className="image-fit-contain"
						src={profilePicture}
						fill
						alt="mini"
						style={{borderRadius: '8px'}}
					/>
				)}
				<Overlay
					c="white"
					gradient="deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)"
					opacity={0.3}
					zIndex={0}
					style={{borderRadius: '8px'}}
				/>
			</Box>

			{profileImageOverlayData && (
				<Box
					pos="absolute"
					bottom="16px"
					left={locale === 'ar' ? 'unset' : '16px'}
					right={locale === 'ar' ? '16px' : 'unset'}
				>
					<MiniCvCardImageText data={profileImageOverlayData} />
				</Box>
			)}
		</Box>
	);
};

export default MiniCvCardImage;
