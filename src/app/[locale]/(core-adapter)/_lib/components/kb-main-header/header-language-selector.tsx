import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {Box, Menu, MenuDropdown, MenuItem, MenuTarget} from '@mantine/core';
import {useLanguageSelector} from './hooks/use-language-selector';
import {useState} from 'react';
import {getHeaderLanguageSelectorSchema} from '@core-adapter/_lib/utils/header';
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
			<MenuTarget>
				<Box>
					<KbButton
						schema={getHeaderLanguageSelectorSchema({
							t,
							openedMenu,
							currentLang
						})}
					/>
				</Box>
			</MenuTarget>
			<MenuDropdown>
				{languageList.map((item, index) => (
					<MenuItem
						w="100%"
						ta="center"
						key={index}
						onClick={item.onClick}
					>
						{item.label}
					</MenuItem>
				))}
			</MenuDropdown>
		</Menu>
	);
};
