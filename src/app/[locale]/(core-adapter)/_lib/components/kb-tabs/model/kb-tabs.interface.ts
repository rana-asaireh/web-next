import {IKbTabsProps} from '@bloovo/web-core/ui';
import {TabsProps} from '@mantine/core';

export type KbTabsBgType = 'light' | 'normal' | 'none';

export interface IKbTabsWrapperSchema extends Omit<TabsProps, 'value' | 'onChange' | 'children'> {
	bgType?: KbTabsBgType;
	bgRadius?: boolean;
}

export interface IKbTabsExtendedProps extends Omit<IKbTabsProps, 'tabsWrapperSchema'> {
	tabsWrapperSchema?: IKbTabsWrapperSchema;
}
