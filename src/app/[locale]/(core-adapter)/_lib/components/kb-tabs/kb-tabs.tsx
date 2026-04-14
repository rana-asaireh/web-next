import {KbTabs as MainKbTabs} from '@bloovo/web-core/ui';
import {memo, ReactNode} from 'react';
import classes from '@core-adapter/_lib/components/kb-tabs/styles/kb-tabs.module.css';
import {TabsProps, TabsTabProps} from '@mantine/core';
import {useRouter} from 'next/navigation';
import {IKbTabsExtendedProps} from '@core-adapter/_lib/components/kb-tabs/model/kb-tabs.interface';

const KbTabs = ({
	tabs,
	tabsWrapperSchema,
	tabSchema,
	activeTab,
	pathname,
	onTabChange,
	tabListSchema
}: IKbTabsExtendedProps): ReactNode => {
	const router = useRouter();
	const {bgType = 'none', bgRadius = false, ...restWrapperSchema} = tabsWrapperSchema ?? {};
	const radiusClass = bgRadius ? 'radius-lg' : '';
	const bgClass = bgType === 'light' ? 'bg-primary-light' : '';

	const wrapperClasses =
		radiusClass || bgClass
			? {
					list: `${bgClass} ${radiusClass}`
				}
			: {};

	// Default styles for HYRDD, can be overridden by passing a different schema prop
	const defaultWrapperSchema = {
		c: 'misc.4',
		orientation: 'horizontal',
		placement: 'left',
		m: 0,
		fw: '700',
		py: 'xs',
		bg: 'transparent',
		variant: 'unstyled',
		classNames: {...classes, ...wrapperClasses}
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
			tabsWrapperSchema={{...defaultWrapperSchema, ...restWrapperSchema}}
			tabSchema={{...defaultTabSchema, ...tabSchema}}
			tabs={tabs}
			activeTab={activeTab}
			onTabChange={onTabChange}
			{...routeMode}
			tabListSchema={tabListSchema}
		/>
	);
};

export default memo(KbTabs);
