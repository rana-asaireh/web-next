import {RefObject} from 'react';
import {INavItem} from './kb-main-layout.interface';
import {AppShellNavbarConfiguration} from '@mantine/core';

export interface IUseKbMainLayout {
	subSideBarCardRef: RefObject<HTMLDivElement | null>;
	footerRef: RefObject<HTMLElement | null>;
	sideNavList: INavItem[];
	navbarConfiguration: AppShellNavbarConfiguration;
	navbarOffset: string;
}
