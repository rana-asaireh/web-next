import {Text, Group, Menu, Flex} from '@mantine/core';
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
				<Menu.Target>
					<Flex align="center" gap="sm" className="cursor-pointer">
						<IconWorld stroke={1} />
						<Text>{t(`${value}`)}</Text>
					</Flex>
				</Menu.Target>
				<Menu.Dropdown>
					{data?.map(({label, value}) => {
						return (
							<Menu.Item
								key={value}
								onClick={() =>
									switchLocale({
										locale: value
									})
								}
							>
								{label}
							</Menu.Item>
						);
					})}
				</Menu.Dropdown>
			</Menu>
		</Group>
	);
};
export default MainLayoutHeaderUserMenuMobileLanguageSelect;
