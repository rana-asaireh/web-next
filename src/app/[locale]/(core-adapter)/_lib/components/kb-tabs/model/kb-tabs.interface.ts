import {IKbTabsProps} from '@bloovo/web-core/ui';
import {TabsListProps, TabsProps} from '@mantine/core';

export type KbTabsBgType = 'light' | 'none';

export interface IKbTabsWrapperSchema extends Omit<TabsProps, 'value' | 'onChange' | 'children'> {
	bgType?: KbTabsBgType;
	bgRadius?: boolean;
}

export interface IKbTabsExtendedProps extends Omit<IKbTabsProps, 'tabsWrapperSchema'> {
	tabsWrapperSchema?: IKbTabsWrapperSchema;
	tabListSchema?: Omit<TabsListProps, 'value' | 'onChange' | 'children'>;
}
