'use client';

import React from 'react';
import {
	Stack,
	Text,
	UnstyledButton,
	SimpleGrid,
	TextInput,
	Box,
	Flex,
	Divider,
	InputLabel,
	InputError
} from '@mantine/core';
import {IKbModalSchema, KbButton, KbCopy} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useShareJob} from '@jobs/_lib/hooks/use-share-job';
import {IPublicJobShareModalProps} from '@jobs/_lib/models/public-job-search.interface';
import {SOCIAL_ICONS_MAP} from '@jobs/_lib/constants/constants';

const ShareJobModal: React.FC<IPublicJobShareModalProps> = ({opened, jobId, url, onClose}): React.ReactNode => {
	const {
		t,
		socialOptions,
		email,
		isSubmitting,
		isLoggedIn,
		showEmailIcon,
		isAllShareOptionsOff,
		emailError,
		setEmail,
		handleSocialShare,
		handleEmailShare
	} = useShareJob({jobId, url, onClose});

	const modalSchema: IKbModalSchema = {
		title: t('share_on_social_media'),
		size: 'lg',
		type: 'info'
	};

	return (
		<KbModal
			modalSchema={modalSchema}
			opened={opened}
			onCloseModal={() => {
				onClose();
				setEmail('');
			}}
		>
			<Stack gap="lg" p="md">
				{socialOptions.length > 0 && (
					<Box bg="gray.0" p="xl" style={{borderRadius: '16px'}}>
						<Stack align="center" gap="lg">
							<SimpleGrid cols={2} spacing="sm">
								{socialOptions.map(({id, color, icon, href}) => (
									<UnstyledButton
										key={id}
										bg={color}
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
										onClick={() => handleSocialShare(href, id)}
										onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
										onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
									>
										{SOCIAL_ICONS_MAP[icon]}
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
						<Box
							bd={`1px solid ${emailError ? 'var(--mantine-color-error)' : 'var(--mantine-color-gray-3)'}`}
							bdrs="md"
							style={{overflow: 'hidden'}}
						>
							<Flex align="stretch">
								<TextInput
									id="email"
									name="email"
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
											disabled: isSubmitting || (!email.trim() && !emailError),
											size: 'lg'
										}}
										onClick={handleEmailShare}
									/>
								</Box>
							</Flex>
						</Box>
						{emailError && <InputError>{emailError}</InputError>}
					</Stack>
				)}
			</Stack>
		</KbModal>
	);
};

export default ShareJobModal;
