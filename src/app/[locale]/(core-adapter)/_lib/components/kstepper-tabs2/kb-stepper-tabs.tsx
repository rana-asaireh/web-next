import {Flex, TextProps} from '@mantine/core';
import {useScreen} from '@bloovo/web-core/hooks';
import {StepperTabsProps} from '@core-adapter/_lib/components/kstepper-tabs2/model/kb-stepper-tabs.interface';
import {StepperTabItem} from '@core-adapter/_lib/components/kstepper-tabs2/kb-stepper-tab-item';

/**
 * KbStepperTabs - A horizontal stepper/tab navigation component.
 *
 * This component renders a series of connected step tabs, commonly used for
 * multi-step workflows, wizards, or progress indicators. Each tab displays
 * a step number, label, and optional sub-label with arrow connectors between tabs.
 *
 * Features:
 * - Responsive text wrapping based on screen size
 * - Customizable active state background color
 * - Support for disabled state
 * - Click handling for tab navigation
 *
 * @component
 * @param {StepperTabsProps} props - The component props
 * @param {TabItem[]} [props.tabsList] - Array of tab items to render
 * @param {TextProps} [props.textSchema] - Mantine text styling props to customize label appearance
 * @param {Function} [props.onClick] - Callback fired when a tab is clicked, receives { stageId, index }
 * @param {string} [props.activeBackgroundColor] - Custom background color for the active tab
 * @param {string} [props.activeStep] - The _id of the currently active tab
 * @param {boolean} [props.disabled=false] - Whether all tabs are disabled
 *
 * @returns {React.ReactElement} The rendered stepper tabs component
 *
 * @example
 * const tabs = [
 *   { _id: '1', label: 'Step 1', subLabel: 'First step' },
 *   { _id: '2', label: 'Step 2', subLabel: 'Second step' },
 *   { _id: '3', label: 'Step 3', subLabel: 'Final step' },
 * ];
 *
 * <KbStepperTabs
 *   tabsList={tabs}
 *   activeStep="1"
 *   activeBackgroundColor="#007bff"
 *   onClick={({ stageId, index }) => setActiveStep(stageId)}
 * />
 */
export const KbStepperTabs = ({
	tabsList,
	textSchema,
	onClick,
	activeBackgroundColor,
	activeStep,
	disabled = false
}: StepperTabsProps): React.ReactElement => {
	const {isMediumScreen} = useScreen();

	const textStyle: TextProps = {
		fz: 13,
		fw: 300,
		ta: 'start',
		style: isMediumScreen ? {textWrap: 'auto'} : {textWrap: 'inherit', maxWidth: 113},
		c: 'primary.2',
		lh: 'normal',
		...textSchema
	};

	if (!tabsList?.length) {
		return <></>;
	}

	const lastIndex = tabsList.length - 1;

	return (
		<Flex
			wrap="wrap"
			rowGap={isMediumScreen ? '' : 'sm'}
			align="center"
			direction={isMediumScreen ? 'column' : 'row'}
		>
			{tabsList?.map((tab, index) => (
				<StepperTabItem
					key={tab._id}
					tab={tab}
					index={index}
					isActive={activeStep === tab._id}
					isFirst={index === 0}
					isLast={index === lastIndex}
					activeBackgroundColor={activeBackgroundColor}
					disabled={disabled}
					textStyle={textStyle}
					onClick={onClick}
				/>
			))}
		</Flex>
	);
};
