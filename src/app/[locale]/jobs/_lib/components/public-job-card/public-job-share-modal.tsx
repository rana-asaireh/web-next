'use client';

import React from 'react';
import {Stack, Text, UnstyledButton, SimpleGrid, TextInput, Box, Flex, Divider, InputLabel} from '@mantine/core';
import {IconBrandFacebook, IconBrandX, IconBrandLinkedin, IconBrandWhatsapp} from '@tabler/icons-react';
import {IKbModalSchema, KbButton, KbCopy} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {usePublicJobShareModal} from '@jobs/_lib/hooks/use-public-job-share-modal';

interface PublicJobShareModalProps {
	opened: boolean;
	jobId: string;
	url: string;
	onClose: () => void;
}

const PublicJobShareModal: React.FC<PublicJobShareModalProps> = ({opened, jobId, url, onClose}): React.ReactNode => {
	const {
		t,
		socialOptions,
		email,
		isSubmitting,
		isLoggedIn,
		showEmailIcon,
		isAllShareOptionsOff,
		setEmail,
		handleSocialShare,
		handleEmailShare
	} = usePublicJobShareModal({jobId, url, onClose});

	const modalSchema: IKbModalSchema = {
		title: t('share_on_social_media'),
		size: 'lg',
		type: 'info'
	};

	const getIcon = (iconName: string) => {
		switch (iconName) {
			case 'facebook':
				return <IconBrandFacebook size={32} />;
			case 'x':
				return <IconBrandX size={32} />;
			case 'linkedin':
				return <IconBrandLinkedin size={32} />;
			case 'whatsapp':
				return <IconBrandWhatsapp size={32} />;
			default:
				return null;
		}
	};

	return (
		<KbModal modalSchema={modalSchema} opened={opened} onCloseModal={onClose}>
			<Stack gap="lg" p="md">
				{socialOptions.length > 0 && (
					<Box bg="gray.0" p="xl" style={{borderRadius: '16px'}}>
						<Stack align="center" gap="lg">
							<SimpleGrid cols={2} spacing="sm">
								{socialOptions.map((opt) => (
									<UnstyledButton
										key={opt.id}
										bg={opt.color}
										h={60}
										w={60}
										bdrs="md"
										c="#fff"
										display="flex"
										style={{
											alignItems: 'center',
											justifyContent: 'center',
											transition: 'transform 0.2s'
										}}
										onClick={() => handleSocialShare(opt.href, opt.id)}
										onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
										onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
									>
										{getIcon(opt.icon)}
									</UnstyledButton>
								))}
							</SimpleGrid>
							<Text>{t('share_on_social_media')}</Text>
						</Stack>
					</Box>
				)}

				{!isAllShareOptionsOff && (
					<KbCopy
						variable={`${process.env.NEXT_PUBLIC_FRONTEND_ENV}${url}`}
						fullWidth
						align="center"
						size="md"
						radius={4}
						mih="2.7rem"
						bg={'var(--mantine-border-light)'}
						c="misc.4"
						style={{direction: 'ltr'}}
					/>
				)}

				{showEmailIcon && isLoggedIn && (
					<Stack gap="xs">
						<InputLabel>{t('email_id')}</InputLabel>
						<Box bd="1px solid var(--mantine-color-gray-3)" bdrs="md" style={{overflow: 'hidden'}}>
							<Flex align="stretch">
								<TextInput
									placeholder={t('email')}
									value={email}
									onChange={(e) => setEmail(e.currentTarget.value)}
									variant="unstyled"
									px="md"
									styles={{input: {height: '100%', minHeight: '2.7rem'}}}
									style={{flex: 1}}
								/>
								<Divider orientation="vertical" />
								<Box w="30%">
									<KbButton
										schema={{
											label: t('share_via_email'),
											variant: 'light',
											radius: '0',
											disabled: isSubmitting || !email.trim(),
											size: 'lg'
										}}
										onClick={handleEmailShare}
									/>
								</Box>
							</Flex>
						</Box>
					</Stack>
				)}
			</Stack>
		</KbModal>
	);
};

export default PublicJobShareModal;
