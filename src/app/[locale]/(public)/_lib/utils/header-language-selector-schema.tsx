import {IconCaretDown} from '@tabler/icons-react';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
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
		color: openedMenu ? 'info.5' : 'misc.1',
		radius: 'xs',
		rightSection: (
			<IconCaretDown
				size="8"
				fill={openedMenu ? 'white' : LAYOUT_COLORS.HEADING}
				color={openedMenu ? 'white' : 'black'}
			/>
		),
		children: (
			<Text pe="xs" c={openedMenu ? 'white' : LAYOUT_COLORS.HEADING}>
				{t(currentLang?.name)}
			</Text>
		)
	};
};
