import {KbTabs as MainKbTabs} from '@bloovo/web-core/ui';
import {memo, ReactNode} from 'react';
import classes from '@core-adapter/_lib/components/kb-tabs/styles/kb-tabs.module.css';
import {TabsProps, TabsTabProps} from '@mantine/core';
import {useRouter} from 'next/navigation';
import {IKbTabsProps} from './models/kb-tabs.interface';

export const KbTabs = ({
	tabs,
	tabsWrapperSchema,
	tabSchema,
	activeTab,
	pathname,
	onTabChange
}: IKbTabsProps): ReactNode => {
	const router = useRouter();

	// Default styles for HYRDD, can be overridden by passing a different schema prop
	const defaultWrapperSchema = {
		c: 'gray.6',
		orientation: 'horizontal',
		placement: 'left',
		m: 0,
		fw: '700',
		py: 'xs',
		bg: 'transparent',
		variant: 'unstyled',
		classNames: classes
	} as TabsProps;

	const defaultTabSchema = {
		fz: 'md'
	} as TabsTabProps;

	const routeMode = pathname
		? {
			router,
			pathname
		}
		: {};

	return (
		<MainKbTabs
			tabsWrapperSchema={{...defaultWrapperSchema, ...tabsWrapperSchema}}
			tabSchema={{...defaultTabSchema, ...tabSchema}}
			tabs={tabs}
			activeTab={activeTab}
			onTabChange={onTabChange}
			{...routeMode}
		/>
	);
};

export default memo(KbTabs);
