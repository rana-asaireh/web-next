import {TextProps} from '@mantine/core';

export interface IKbStepperTab {
	_id: string;
	label: string;
	subLabel?: string;
	action?: string;
	count?: number;
	disabled?: boolean;
}
export interface IKbStepperTabProps {
	tab: IKbStepperTab;
	showIcon: boolean;
	disabled?: boolean;
	showCount?: boolean;
	onClick?: ({stageId}: {stageId: string}) => void;
	withAscCount?: boolean;
	index: number;
	backgroundColor?: string;
	activeBackgroundColor?: string;
	textSchema?: TextProps;
	size: 'sm' | 'md' | 'lg';
}
