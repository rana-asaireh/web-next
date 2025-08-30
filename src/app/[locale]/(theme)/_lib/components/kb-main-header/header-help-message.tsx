import React, {ReactNode} from 'react';
import {Divider, List, ListItem, ThemeIcon, Text, Box} from '@mantine/core';
import {IconHelp} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {KbDrawer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useTranslations} from 'next-intl';
import {useHeaderHelpMessage} from './hooks/use-header-help-message';

const HeaderHelpMessages = (): ReactNode => {
	const t = useTranslations('help');
	const [opened, {open, close}] = useDisclosure(false);
	const {headerHelpMessageListItems} = useHeaderHelpMessage();

	return (
		<>
			<ThemeIcon
				radius="xl"
				size={35}
				bg="misc.0"
				onClick={open}
				c="black"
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
					{headerHelpMessageListItems?.map(
						({id, titleKey, descriptionKey, listItems}) => {
							return (
								<Box key={id}>
									<Text size="sm" my="md" fw="500">
										{t(titleKey)}
									</Text>
									<Text
										size="sm"
										{...(listItems && {pb: 'md'})}
									>
										{t(descriptionKey)}
									</Text>
									{listItems && (
										<List
											withPadding
											spacing={0}
											py="md"
											listStyleType="disc"
											size="sm"
										>
											{listItems?.map(
												(itemKey, index) => (
													<ListItem
														key={`help-item-${index}`}
													>
														{t(itemKey)}
													</ListItem>
												)
											)}
										</List>
									)}
									<Divider />
								</Box>
							);
						}
					)}
				</Box>
			</KbDrawer>
		</>
	);
};

export default HeaderHelpMessages;
