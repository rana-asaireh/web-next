import React from 'react';
import {Box, Card, Stack, Avatar, CardSection} from '@mantine/core';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbImage} from '@bloovo/web-core/ui';
import ProfileHeaderLanguageSwitcher from '@users/_lib/components/shared-profile/profile-header-language-switcher';
import ProfileInfo from '@users/_lib/components/shared-profile/profile-info';
import {
	SHARED_PROFILE_ICONS,
	SHARED_PROFILE_LOGO_IMAGE
} from '@users/_lib/constants/shared-profile.constants';
import {JOBBIT_LOGO_ALT} from '@core-adapter/_lib/constant/general';
import useSharedProfile from '@users/_lib/hooks/use-shared-profile';
import classes from '@users/_lib/styles/profile-header.module.css';

export const ProfileHeader: React.FC = () => {
	const {isSmallScreen} = useScreen();
	const {profilePictureUrl} = useSharedProfile();
	const avatarSize = isSmallScreen ? 110 : 170;
	const avatarBottom = isSmallScreen ? -45 : -80;
	const backgroundHeight = isSmallScreen ? 180 : 275;

	return (
		<>
			<Card p={0} className={classes.cardWithCustomRadius}>
				<CardSection
					h={backgroundHeight}
					pos="relative"
					bg={`url('${SHARED_PROFILE_ICONS.BACKGROUND}') center/cover no-repeat, #0b0757`}
				>
					<Stack
						justify="center"
						align="center"
						pos="relative"
						w="100%"
					>
						{!isSmallScreen && (
							<CardSection mt={-50}>
								<KbImage
									schema={{
										width: 300,
										height: 300,
										src: SHARED_PROFILE_LOGO_IMAGE,
										alt: JOBBIT_LOGO_ALT
									}}
								/>
							</CardSection>
						)}
						<CardSection
							pos="absolute"
							top={{base: 40, md: '35%'}}
							style={{insetInlineEnd: 40}}
						>
							<ProfileHeaderLanguageSwitcher />
						</CardSection>
					</Stack>
				</CardSection>
			</Card>

			<Box pos="relative">
				<Avatar
					src={profilePictureUrl}
					size={avatarSize}
					radius="50%"
					pos="absolute"
					left="50%"
					bottom={avatarBottom}
					className={classes.profileImageCircle}
				/>
			</Box>

			<ProfileInfo />
		</>
	);
};
