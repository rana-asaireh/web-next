import React, {ReactNode} from 'react';
import {Divider, List, ListItem, ThemeIcon, Text, Box} from '@mantine/core';
import {IconHelp} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {KbDrawer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@core-adapter/_lib/hooks/use-website-settings';
import {HeaderHelpMessageList} from '@core-adapter/_lib/constant/header-help-message.constant';

const HeaderHelpMessages = (): ReactNode => {
	const [opened, {open, close}] = useDisclosure(false);
	const {settings} = useWebsiteSettings();
	const isDefaultAuthVisible =
		!!settings?.login_and_signup_section_visibility;

	const headerHelpMessageListItems = HeaderHelpMessageList.filter((list) =>
		list?.showOnlyWhenDefaultAuth ? isDefaultAuthVisible : true
	);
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
				title={t('help_title')}
			>
				<Divider />
				<Box mx="lg" px="sm" my="lg" c={LAYOUT_COLORS.HEADING}>
					{headerHelpMessageListItems?.map((list) => {
						return (
							<Box key={list?.id}>
								<Text size="sm" my="md" fw="500">
									{t(list?.titleKey)}
								</Text>
								<Text
									size="sm"
									pb={list?.listItems ? undefined : 'md'}
								>
									{t(list?.descriptionKey)}
								</Text>
								{list?.listItems && (
									<List
										withPadding
										spacing={0}
										py="md"
										listStyleType="disc"
										size="sm"
									>
										{list?.listItems?.map(
											(itemKey, index) => (
												<ListItem key={index}>
													{t(itemKey)}
												</ListItem>
											)
										)}
									</List>
								)}
								<Divider />
							</Box>
						);
					})}
				</Box>
			</KbDrawer>
		</>
	);
};

export default HeaderHelpMessages;
