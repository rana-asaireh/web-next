'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';
import useSharedProfile from '@users/_lib/hooks/use-shared-profile';
import {ProfileHeader} from '@users/_lib/components/shared-profile/profile-header';
import {ProfileCards} from '@users/_lib/components/shared-profile/profile-cards';
import ProfileContentLoading from '@users/_lib/components/shared-profile/profile-content-loading';

const ProfileContent: React.FC = () => {
	const t = useTranslations('shared_profile');
	const {handleDownloadVirtualContactFile, isLoading} = useSharedProfile();
	const addToContactsButtonSchema: IKbButton = {
		label: t('add_to_contacts'),
		radius: 'md',
		size: 'lg'
	};
	if (isLoading) {
		return <ProfileContentLoading />;
	}

	return (
		<>
			<Box flex={1} mih="100vh">
				<ProfileHeader />
				<Flex mt={{base: 'md', md: 'lg'}} px="md" justify="center">
					<ProfileCards />
				</Flex>
			</Box>
			<Box hiddenFrom="md" px="md" pb="md">
				<KbButton
					schema={addToContactsButtonSchema}
					onClick={handleDownloadVirtualContactFile}
				/>
			</Box>
		</>
	);
};

export default ProfileContent;
