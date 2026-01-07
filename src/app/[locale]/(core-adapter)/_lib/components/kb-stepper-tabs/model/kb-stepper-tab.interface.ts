import {TextProps} from '@mantine/core';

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
