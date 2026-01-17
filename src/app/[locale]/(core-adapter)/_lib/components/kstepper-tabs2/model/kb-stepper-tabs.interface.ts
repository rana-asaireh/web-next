import {TextProps} from '@mantine/core';

/**
 * Represents a single tab item in the stepper navigation.
 *
 * @interface TabItem
 * @property {string} _id - Unique identifier for the tab
 * @property {string} label - Primary text displayed on the tab
 * @property {string} subLabel - Secondary/description text displayed below the label
 */
export interface TabItem {
	_id: string;
	label: string;
	subLabel: string;
}

/**
 * Props for the KbStepperTabs component.
 *
 * @interface StepperTabsProps
 * @property {TabItem[]} [tabsList] - Array of tab items to be rendered
 * @property {TextProps} [textSchema] - Mantine text styling props for customizing label appearance
 * @property {Function} [onClick] - Callback function when a tab is clicked
 * @property {string} [activeBackgroundColor] - Background color for the currently active tab
 * @property {string} [activeStep] - The _id of the currently active/selected tab
 * @property {boolean} [disabled] - Whether all tabs should be disabled (non-interactive)
 */
export interface StepperTabsProps {
	tabsList?: TabItem[];
	textSchema?: TextProps;
	onClick?: (params: {stageId: string; index: number}) => void;
	activeBackgroundColor?: string;
	activeStep?: string;
	disabled?: boolean;
}

/**
 * Props for the StepperTabItem component.
 *
 * @interface TabItemProps
 * @property {TabItem} tab - The tab data to render
 * @property {number} index - Zero-based position index of the tab
 * @property {boolean} isActive - Whether this tab is currently selected
 * @property {boolean} isFirst - Whether this is the first tab in the list
 * @property {boolean} isLast - Whether this is the last tab in the list
 * @property {string} [activeBackgroundColor] - Background color when tab is active
 * @property {boolean} disabled - Whether the tab is disabled
 * @property {TextProps} textStyle - Mantine text styling props for the labels
 * @property {Function} [onClick] - Callback function when the tab is clicked
 */
export interface TabItemProps {
	tab: TabItem;
	index: number;
	isActive: boolean;
	isFirst: boolean;
	isLast: boolean;
	activeBackgroundColor?: string;
	disabled: boolean;
	textStyle: TextProps;
	onClick?: (params: {stageId: string; index: number}) => void;
}
/**
 * Return type for getTabStyles function.
 */
export interface TabStyles {
	position: 'relative';
	borderTop: string;
	borderBottom: string;
	borderLeft: string;
	borderRight: string;
	borderRadius: string;
}

/**
 * Return type for getArrowStyles function.
 */
export interface ArrowStyles {
	position: 'absolute';
	transform: string;
	zIndex: number;
	borderWidth: string;
	borderStyle: 'solid';
	borderColor: string | undefined;
}
