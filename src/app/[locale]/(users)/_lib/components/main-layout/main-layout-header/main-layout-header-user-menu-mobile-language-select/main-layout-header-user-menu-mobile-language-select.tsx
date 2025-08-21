import {
	Text,
	Group,
	Menu,
	Flex,
	MenuItem,
	MenuTarget,
	MenuDropdown
} from '@mantine/core';
import {IconWorld} from '@tabler/icons-react';
import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {useLocaleSwitch} from '@bloovo/web-core/hooks';

const MainLayoutHeaderUserMenuMobileLanguageSelect = ({
	value,
	data
}: {
	value: string;
	data: {label: string; value: string}[];
}): ReactNode => {
	const {switchLocale} = useLocaleSwitch();
	const t = useTranslations('auth');

	return (
		<Group>
			<Menu withArrow>
				<MenuTarget>
					<Flex align="center" gap="sm" className="cursor-pointer">
						<IconWorld stroke={1} />
						<Text>{t(`${value}`)}</Text>
					</Flex>
				</MenuTarget>
				<MenuDropdown>
					{data?.map(({label, value}) => {
						return (
							<MenuItem
								key={value}
								onClick={() =>
									switchLocale({
										locale: value
									})
								}
							>
								{label}
							</MenuItem>
						);
					})}
				</MenuDropdown>
			</Menu>
		</Group>
	);
};
export default MainLayoutHeaderUserMenuMobileLanguageSelect;
