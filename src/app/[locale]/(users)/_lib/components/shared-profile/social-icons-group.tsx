import React, {useState} from 'react';
import {Group, ActionIcon} from '@mantine/core';
import {IconDots} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import SocialIconsModal from '@users/_lib/components/shared-profile/social-icons-modal';
import useSharedProfile from '@users/_lib/hooks/use-shared-profile';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbClickableImage} from '@bloovo/web-core/ui';

const SocialIconsGroup: React.FC = () => {
	const t = useTranslations('shared_profile');
	const {isSmallScreen} = useScreen();
	const {socialButtons} = useSharedProfile();
	const [modalOpen, setModalOpen] = useState(false);
	const iconsToShow = isSmallScreen
		? socialButtons.slice(0, 3)
		: socialButtons;

	return (
		<>
			<Group gap="sm" justify="center" mt="lg">
				{iconsToShow.map(({url, Icon, key}) =>
					url ? (
						<KbClickableImage
							key={key}
							redirectUrl={url}
							imgSrc={Icon}
							altText={key}
						/>
					) : null
				)}
				{isSmallScreen && socialButtons.length > 3 && (
					<ActionIcon
						onClick={() => setModalOpen(true)}
						radius="xl"
						size="lg"
						variant="subtle"
						key="more-socials"
						aria-label={t('social_information')}
					>
						<IconDots size={24} />
					</ActionIcon>
				)}
			</Group>

			<SocialIconsModal opened={modalOpen} setOpened={setModalOpen} />
		</>
	);
};

export default SocialIconsGroup;
