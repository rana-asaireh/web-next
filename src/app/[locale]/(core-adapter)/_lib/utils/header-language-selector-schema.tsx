import {IconCaretDown} from '@tabler/icons-react';
import {Text} from '@mantine/core';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';

export const getHeaderLanguageSelectorSchema = ({
	t,
	openedMenu,
	currentLang
}: {
	t: ITranslateFunction;
	openedMenu: boolean;
	currentLang: {name: string};
}): IKbButton => {
	return {
		variant: openedMenu ? 'filled' : 'outline',
		size: 'sm',
		color: openedMenu ? 'primary' : 'misc.2',
		radius: 'xs',
		rightSection: (
			<IconCaretDown
				size="8"
				fill={openedMenu ? 'white' : 'misc.6'}
				color={openedMenu ? 'white' : 'misc.6'}
			/>
		),
		children: (
			<Text pe="xs" c={openedMenu ? 'white' : 'misc.6'}>
				{t(currentLang?.name)}
			</Text>
		)
	};
};
