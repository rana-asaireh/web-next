import {Flex, TabsTab, Text} from '@mantine/core';
import {IconTriangleFilled} from '@tabler/icons-react';
import {forwardRef} from 'react';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {IKbStepperTabProps} from '@core-adapter/_lib/components/kb-stepper-tabs/model/kb-stepper-tab.interface';
import classes from './styles/kb-stepper-tab.module.css';
import {useScreen} from '@bloovo/web-core/hooks';

// ForwardRef with proper typing
/**
 * Represents a single tab within a stepper component.
 * It displays a label, an optional icon, and an optional count.
 * It can be disabled and handles click events to notify the parent component.
 *
 * @param {object} props - The properties for the KbStepperTab component.
 * @param {IKbStepperTab} props.tab - The tab data object.
 * @param {string} props.tab.label - The label text for the tab.
 * @param {number} [props.tab.count] - The count to display on the tab.
 * @param {string} props.tab._id - The unique identifier for the tab.
 * @param {boolean} props.showIcon - Whether to display an icon on the tab.
 * @param {boolean} [props.disabled] - Whether the tab is disabled.
 * @param {boolean} [props.showCount] - Whether to display the count on the tab.
 * @param {({stageId}: {stageId: string}) => void} [props.onClick] - Callback function when the tab is clicked.
 * @param {React.Ref<HTMLButtonElement>} ref - Forwarded ref to the underlying button element.
 * @returns {JSX.Element} The rendered stepper tab component.
 *
 * @example
 * ```tsx
 * const MyStepper = () => {
 *   const tabs = [
 *     { _id: 'step1', label: 'Step 1', count: 3 },
 *     { _id: 'step2', label: 'Step 2' },
 *   ];
 *   const [activeTab, setActiveTab] = useState('step1');
 *
 *   const handleTabClick = ({ stageId }) => {
 *     setActiveTab(stageId);
 *     console.log(`Tab ${stageId} clicked`);
 *   };
 *
 *   return (
 *     <div>
 *       {tabs.map(tab => (
 *         <KbStepperTab
 *           key={tab._id}
 *           tab={tab}
 *           showIcon={activeTab === tab._id}
 *           showCount
 *           onClick={handleTabClick}
 *           disabled={tab._id === 'step2' && activeTab !== 'step2'} // Example: disable step2 if not active
 *         />
 *       ))}
 *     </div>
 *   );
 * };
 * ```
 */

export const KbStepperTab = forwardRef<HTMLButtonElement, IKbStepperTabProps>(function JBStepperTab(
	{
		tab: {label, _id, subLabel},
		showIcon,
		disabled,
		onClick,
		withAscCount,
		index,
		tabStyle,
		textSchema,
		size = 'lg',
		isStartOfLine,
		isEndOfLine
	},
	ref
) {
	const {isSmallScreen} = useScreen();
	const handleTabClicked = () => {
		if (onClick) {
			onClick({stageId: _id});
		}
	};

	return (
		<TabsTab
			onClick={handleTabClicked}
			value={_id}
			leftSection={showIcon && <IconTriangleFilled width={24} />}
			disabled={disabled}
			ref={ref}
			style={Object.keys(tabStyle).length > 0 ? tabStyle : undefined}
			data-start-of-line={isStartOfLine}
			data-end-of-line={isEndOfLine}
			className={classes[size]}
		>
			<Flex align="center" p="sm" gap="16px" pl={showIcon ? 'sm' : 0} w={{sm: '100%', md: 130}} mih={53}>
				{withAscCount && (
					<Text fz="18px" fw={600}>
						{index + 1}
					</Text>
				)}
				<Flex direction="column" align="flex-start">
					<KbTruncatedText
						tooltipText={label}
						textSchema={{
							fz: 12,
							fw: 300,
							ta: 'start',
							style: isSmallScreen ? {textWrap: 'auto'} : {textWrap: 'inherit', maxWidth: 113},
							...textSchema
						}}
					>
						{label}
					</KbTruncatedText>

					<KbTruncatedText
						tooltipText={subLabel}
						textSchema={{
							fz: 12,
							fw: 300,
							c: '#000000',
							ta: 'start',
							style: isSmallScreen ? {textWrap: 'auto'} : {textWrap: 'inherit', maxWidth: 113},
							...textSchema
						}}
					>
						{subLabel}
					</KbTruncatedText>
				</Flex>
			</Flex>
			{isEndOfLine && !isSmallScreen && (
				<div className={classes.arrowRight}>
					<IconTriangleFilled width={24} />
				</div>
			)}
		</TabsTab>
	);
});
