import {IKbTab} from '@bloovo/web-core/ui';

export const getActiveTab = ({tabs, pathname}: {tabs: IKbTab[]; pathname: string}): string => {
	return tabs.find((tab) => pathname.includes(tab.value))?.value || tabs[0]?.value;
};
