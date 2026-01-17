import {TextProps} from '@mantine/core';
import {RefObject} from 'react';

// Core tab data
export interface IKbStepperTab {
	_id: string;
	label: string;
	subLabel?: string;
	action?: string;
	count?: number;
	disabled?: boolean;
}

// Shared property unit for styling/counts/features
export interface IKbStepperTabPropsBase {
	disabled?: boolean;
	showCount?: boolean;
	withAscCount?: boolean;
	backgroundColor?: string;
	activeBackgroundColor?: string;
	textSchema?: TextProps;
	size?: 'sm' | 'md' | 'lg';
}

// For components working with multiple tabs
export interface IKbStepperTabsCommonProps extends IKbStepperTabPropsBase {
	tabsList?: IKbStepperTab[];
	activeStep?: string;
}

// For the standard (desktop?) tab component
export interface IKbStepperTabProps extends IKbStepperTabPropsBase {
	tab: IKbStepperTab;
	showIcon: boolean;
	onClick?: ({stageId}: {stageId: string}) => void;
	index: number;
	isStartOfLine?: boolean;
	isEndOfLine?: boolean;
	tabStyle: React.CSSProperties;
}

// For the main tabs container
export interface IKbStepperTabsProps extends IKbStepperTabsCommonProps {
	offsetScrollbars?: boolean | 'x' | 'y';
	onClick?: ({stageId, index}: {stageId: string; index: number}) => void;
}

// For mobile tab containers, sharing common props with the tabs container
export interface IKbStepperTabsMobileProps extends IKbStepperTabsCommonProps {
	scrollableRef: RefObject<HTMLDivElement | null>;
	targetRef: RefObject<HTMLButtonElement | null>;
	handleTabClick: ({stageId, index}: {stageId: string; index: number}) => void;
	tabStyle: React.CSSProperties;
}
