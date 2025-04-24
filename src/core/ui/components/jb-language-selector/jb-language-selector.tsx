'use client';

import {Group, Menu, ThemeIcon, useMantineTheme} from '@mantine/core';
import {IconCaretDown, IconWorld} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {infoColorsArray, LAYOUT_COLORS} from '@core/ui/theme/constants';
import useLocaleSwitch from '@/core/hooks/use-locale-switch';
import {LANGUAGES} from '@/core/constants/general';

const JbLanguageSelector: React.FC = () => {
	const t = useTranslations('auth');
	const theme = useMantineTheme();
	const {switchLocale} = useLocaleSwitch();

	return (
		<Menu withArrow>
			<Menu.Target>
				<Group gap="xs" className="cursor-pointer" visibleFrom="sm">
					<ThemeIcon
						size="2.5rem"
						radius="xl"
						bg={infoColorsArray[0]}
						c={LAYOUT_COLORS.SUB_HEADING}
					>
						<IconWorld />
					</ThemeIcon>
					<IconCaretDown size={18} color={theme.colors.misc[5]} />
				</Group>
			</Menu.Target>
			<Menu.Dropdown>
				{Object.values(LANGUAGES)?.map(({abbreviation, name}) => {
					return (
						<Menu.Item
							key={abbreviation}
							onClick={() =>
								switchLocale({
									locale: abbreviation
								})
							}
						>
							{t(name)}
						</Menu.Item>
					);
				})}
			</Menu.Dropdown>
		</Menu>
	);
};

export default JbLanguageSelector;
