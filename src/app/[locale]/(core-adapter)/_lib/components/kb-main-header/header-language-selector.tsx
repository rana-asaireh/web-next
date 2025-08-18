import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {Box, Menu} from '@mantine/core';
import {useLanguageSelector} from './hooks/use-language-selector';
import {useState} from 'react';
import {getHeaderLanguageSelectorSchema} from '@public-module/_lib/utils/header-language-selector-schema';

/**
 * Language selector component for authentication layout.
 * @returns JSX.Element
 */

export const HeaderLanguageSelector: React.FC = () => {
	const t = useTranslations('core');
	const [openedMenu, setOpenedMenu] = useState(false);
	const {languageList, currentLang} = useLanguageSelector();

	return (
		<Menu width="target" opened={openedMenu} onChange={setOpenedMenu}>
			<Menu.Target>
				<Box>
					<KbButton
						schema={getHeaderLanguageSelectorSchema({
							t,
							openedMenu,
							currentLang
						})}
					/>
				</Box>
			</Menu.Target>
			<Menu.Dropdown>
				{languageList.map((item, index) => (
					<Menu.Item
						w="100%"
						ta="center"
						key={index}
						onClick={item.onClick}
					>
						{item.label}
					</Menu.Item>
				))}
			</Menu.Dropdown>
		</Menu>
	);
};
