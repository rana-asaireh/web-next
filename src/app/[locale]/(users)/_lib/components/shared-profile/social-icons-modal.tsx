import React from 'react';
import {Stack, Text, Flex, Paper} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbModal, KbImage} from '@bloovo/web-core/ui';
import useSharedProfile from '@users/_lib/hooks/use-shared-profile';
import {ISocialIconsModalProps} from '@users/_lib/models/shared-profile.interface';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const SocialIconsModal: React.FC<ISocialIconsModalProps> = ({
	opened,
	setOpened
}) => {
	const t = useTranslations('shared_profile');
	const {socialButtons} = useSharedProfile();

	return (
		<KbModal
			modalSchema={{
				size: 'md',
				title: t('social_information'),
				closeIcon: true,
				withoutFooter: true
			}}
			opened={opened}
			setOpened={setOpened}
			allowedUserTypes={[]}
		>
			<Stack>
				{socialButtons.map(({url, Icon, key, displayName}) =>
					url ? (
						<KbLink
							key={key}
							href={url}
							target="_blank"
							color="misc.5"
						>
							<Paper withBorder radius="md" p="md">
								<Flex align="center" gap="md">
									<KbImage
										schema={{
											src: Icon,
											alt: key,
											width: 32,
											height: 32
										}}
									/>
									<Text>{t(displayName)}</Text>
								</Flex>
							</Paper>
						</KbLink>
					) : null
				)}
			</Stack>
		</KbModal>
	);
};

export default SocialIconsModal;
