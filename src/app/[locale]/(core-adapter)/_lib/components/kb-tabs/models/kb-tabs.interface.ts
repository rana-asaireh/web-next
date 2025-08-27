import {IKbTab} from '@bloovo/web-core/ui';
import {TabsProps, TabsTabProps} from '@mantine/core';

export interface IKbTabsProps {
	tabs: IKbTab[];
	activeTab?: string;
	onTabChange?: (value: string) => void;
	pathname?: string;
	tabsWrapperSchema?: Omit<TabsProps, 'value' | 'onChange' | 'children'>;
	tabSchema?: Omit<TabsTabProps, 'value' | 'onChange' | 'children'>;
}
