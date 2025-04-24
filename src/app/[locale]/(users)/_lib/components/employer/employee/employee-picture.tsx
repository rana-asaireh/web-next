import {ThemeIcon} from '@mantine/core';
import {IconUser} from '@tabler/icons-react';
import Image from 'next/image';

const EmployeePicture = ({
	userPictureUrl
}: {
	userPictureUrl?: string;
}): React.ReactNode => {
	return (
		<>
			{userPictureUrl && (
				<Image
					src={userPictureUrl}
					className="image-fit-contain"
					fill
					alt="Profile"
				/>
			)}
			{!userPictureUrl && (
				<ThemeIcon size={90} bg="info.1">
					<IconUser
						color="var(--mantine-primary-color-filled)"
						stroke={1.5}
						size={26}
					/>
				</ThemeIcon>
			)}
		</>
	);
};

export default EmployeePicture;
