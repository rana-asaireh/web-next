import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {Box, Menu, MenuDropdown, MenuItem, MenuTarget} from '@mantine/core';
import {useSystemLanguageSelector} from './hooks/use-system-language-selector';
import {useState} from 'react';
import {getHeaderLanguageSelectorSchema} from '@theme/_lib/utils/header';
/**
 * Language selector component for authentication layout.
 * @returns JSX.Element
 */

export const HeaderLanguageSelector: React.FC = () => {
	const t = useTranslations('core');
	const [openedMenu, setOpenedMenu] = useState(false);
	const {languageList, currentLang} = useSystemLanguageSelector();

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
				{languageList.map(({label, onClick}, index) => (
					<MenuItem
						w="100%"
						ta="center"
						key={index}
						onClick={onClick}
					>
						{label}
					</MenuItem>
				))}
			</MenuDropdown>
		</Menu>
	);
};
