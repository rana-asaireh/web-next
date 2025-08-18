import React, {ReactNode} from 'react';
import {Divider, List, ListItem, ThemeIcon, Text, Box} from '@mantine/core';
import {IconHelp} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {KbDrawer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useTranslations} from 'next-intl';

const HeaderHelpMessage = (): ReactNode => {
	const [opened, {open, close}] = useDisclosure(false);
	// TODO:: Set it later from website settings
	const isDefaultAuthVisible = true;
	const t = useTranslations('help');

	return (
		<>
			<ThemeIcon
				radius="xl"
				size="md"
				bg="misc.0"
				onClick={open}
				c={LAYOUT_COLORS.HEADING}
				className="cursor-pointer"
				mb="xs"
			>
				<IconHelp size={20} />
			</ThemeIcon>

			<KbDrawer
				onClose={close}
				opened={opened}
				size="sm"
				withHeader
				title="Help"
			>
				<Divider />
				<Box mx="lg" px="sm" my="lg" c={LAYOUT_COLORS.HEADING}>
					{isDefaultAuthVisible && (
						<Box>
							<Text size="sm" my="md" fw="500">
								{t('create_strong_password')}
							</Text>
							<Text size="sm">{t('strong_password_intro')}</Text>
							<List
								withPadding
								spacing={0}
								py="md"
								listStyleType="disc"
								size="sm"
							>
								<ListItem>
									{t('strong_password_first_step')}
								</ListItem>
								<ListItem>
									{t('strong_password_second_step')}
								</ListItem>
								<ListItem>
									{t('strong_password_third_step')}
								</ListItem>
								<ListItem>
									{t('strong_password_fourth_step')}
								</ListItem>
							</List>
							<Divider />
							<Text size="sm" my="md" fw="500">
								{t('avoid_password_reuse')}
							</Text>
							<Text size="sm" pb="md">
								{t('avoid_password_reuse_warning')}
							</Text>
							<Divider />
							<Text size="sm" my="md" fw="500">
								{t('changing_your_password_periodically')}
							</Text>
							<Text size="sm" pb="md">
								{t('changing_your_password_periodically_hint')}
							</Text>
							<Divider />
						</Box>
					)}
					<Text size="sm" my="md" fw="500">
						{t('use_multi_factor_authentication')}
					</Text>
					<Text size="sm">
						{t('use_multi_factor_authentication_hint')}
					</Text>
					<List
						withPadding
						spacing={0}
						py="md"
						listStyleType="disc"
						size="sm"
					>
						<ListItem>{t('use_mfa_first_step')}</ListItem>
						<ListItem>{t('use_mfa_second_step')}</ListItem>
						<ListItem>{t('use_mfa_third_step')}</ListItem>
					</List>
					<Divider />

					<Text size="sm" my="md" fw="500">
						{t('use_secure_network_connection')}
					</Text>
					<Text size="sm">
						{t('use_secure_network_connection_hint')}
					</Text>
					<List
						withPadding
						spacing={0}
						py="md"
						listStyleType="disc"
						size="sm"
					>
						<ListItem>
							{t('use_secure_network_first_step')}
						</ListItem>
						<ListItem>
							{t('use_secure_network_second_step')}
						</ListItem>
					</List>
					<Divider />

					<Text size="sm" my="md" fw="500">
						{t('keep_your_browser_uptodate')}
					</Text>
					<Text size="sm" pb="md">
						{t('keep_your_browser_uptodate_hint')}
					</Text>
					<Divider />

					<Text size="sm" my="md" fw="500">
						{t('dont_share_your_information_with_others')}
					</Text>
					<Text size="sm">
						{t('dont_share_your_information_with_others_hint')}
					</Text>
					<List
						withPadding
						spacing={0}
						py="md"
						listStyleType="disc"
						size="sm"
					>
						<ListItem>{t('share_info_first_step')}</ListItem>
						<ListItem>{t('share_info_second_step')}</ListItem>
						<ListItem>{t('share_info_third_step')}</ListItem>
					</List>
					<Divider />
					<Text size="sm" my="md" fw="500">
						{t('lock_off_your_screen')}
					</Text>
					<Text size="sm" pb="md">
						{t('lock_off_your_screen_hint')}
					</Text>
					<Divider />
				</Box>
			</KbDrawer>
		</>
	);
};

export default HeaderHelpMessage;
