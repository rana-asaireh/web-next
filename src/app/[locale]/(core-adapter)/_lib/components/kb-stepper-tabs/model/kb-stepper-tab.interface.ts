import {TextProps} from '@mantine/core';
import {RefObject} from 'react';

export interface IKbStepperTab {
	_id: string;
	label: string;
	subLabel?: string;
	action?: string;
	count?: number;
	disabled?: boolean;
}
export interface IKbStepperTabPropsUnit {
	disabled?: boolean;
	showCount?: boolean;
	withAscCount?: boolean;
	backgroundColor?: string;
	activeBackgroundColor?: string;
	textSchema?: TextProps;
	size?: 'sm' | 'md' | 'lg';
}

export interface IKbStepperTabProps extends IKbStepperTabPropsUnit {
	tab: IKbStepperTab;
	showIcon: boolean;
	onClick?: ({stageId}: {stageId: string}) => void;
	index: number;
	isStartOfLine?: boolean;
	isEndOfLine?: boolean;
	tabStyle: React.CSSProperties;
}
export interface IKbStepperTabsProps extends IKbStepperTabPropsUnit {
	tabsList?: IKbStepperTab[];
	activeStep?: string;
	offsetScrollbars?: boolean | 'x' | 'y';
	onClick?: ({stageId, index}: {stageId: string; index: number}) => void;
	backgroundColor?: string;
}
export interface IKbStepperTabsMobileProps {
	tabsList?: IKbStepperTab[];
	activeStep?: string;
	scrollableRef: RefObject<HTMLDivElement | null>;
	disabled?: boolean;
	showCount?: boolean;
	targetRef: RefObject<HTMLButtonElement | null>;
	handleTabClick: ({stageId, index}: {stageId: string; index: number}) => void;
	tabStyle: React.CSSProperties;
	withAscCount?: boolean;
}
