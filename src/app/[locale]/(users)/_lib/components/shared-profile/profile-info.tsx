import React from 'react';
import {Container, Stack, Title, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import SocialIconsGroup from '@users/_lib/components/shared-profile/social-icons-group';
import useSharedProfile from '@users/_lib/hooks/use-shared-profile';

const ProfileInfo: React.FC = () => {
	const {fullName, currentJobTitle, email, mobileNumber, socialButtons} =
		useSharedProfile();

	return (
		<Container>
			<Stack align="center" gap="xs" mt={{base: 50, sm: 90}}>
				<Title mt="md" order={1} fz="xxl">
					{fullName}
				</Title>
				{currentJobTitle && (
					<Text c={LAYOUT_COLORS.SUB_HEADING}>{currentJobTitle}</Text>
				)}
				{email && <Text c={LAYOUT_COLORS.SUB_HEADING}>{email}</Text>}
				{mobileNumber && (
					<Text
						c={LAYOUT_COLORS.SUB_HEADING}
						className="phone-unicode"
					>
						{mobileNumber}
					</Text>
				)}
			</Stack>
			{!!socialButtons.length && <SocialIconsGroup />}
		</Container>
	);
};

export default ProfileInfo;
