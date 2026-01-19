import {TabItemProps} from '@core-adapter/_lib/components/kstepper-tabs2/model/kb-stepper-tabs.interface';
import {Box, Flex, Text} from '@mantine/core';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {getArrowStyles, getTabStyles} from '@core-adapter/_lib/components/kstepper-tabs2/utils/stepper-tab';
import {
	ARROW_SIZE,
	DEFAULT_BG_COLOR,
	TAB_HEIGHT,
	TAB_WIDTH
} from '@core-adapter/_lib/components/kstepper-tabs2/constant/stepper-tab';
import {useScreen} from '@bloovo/web-core/hooks';
import {useLocale} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

/**
 * StepperTabItem - A single tab item component used within a stepper navigation.
 *
 * This component renders an individual step/tab with a label, sub-label, step number,
 * and an arrow indicator (except for the last item). It supports active states with
 * customizable background colors.
 *
 * @component
 * @param {TabItemProps} props - The component props
 * @param {TabItem} props.tab - The tab data containing _id, label, and subLabel
 * @param {number} props.index - The zero-based index of the tab in the list
 * @param {boolean} props.isActive - Whether this tab is currently active/selected
 * @param {boolean} props.isFirst - Whether this is the first tab in the list
 * @param {boolean} props.isLast - Whether this is the last tab in the list
 * @param {string} [props.activeBackgroundColor] - Custom background color for active state
 * @param {boolean} props.disabled - Whether the tab is disabled (affects cursor style)
 * @param {TextProps} props.textStyle - Mantine text styling props for labels
 * @param {Function} [props.onClick] - Callback fired when the tab is clicked, receives { stageId, index }
 *
 * @example
 * <StepperTabItem
 *   tab={{ _id: '1', label: 'Step 1', subLabel: 'Description' }}
 *   index={0}
 *   isActive={true}
 *   isFirst={true}
 *   isLast={false}
 *   activeBackgroundColor="#007bff"
 *   disabled={false}
 *   textStyle={{ fz: 13 }}
 *   onClick={({ stageId, index }) => console.log(stageId, index)}
 * />
 */
export const StepperTabItem = ({
	tab,
	index,
	isActive,
	isFirst,
	isLast,
	activeBackgroundColor,
	disabled,
	textStyle,
	onClick
}: TabItemProps): React.ReactElement => {
	const {_id, label, subLabel} = tab;
	const {isMediumScreen} = useScreen();
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const isRtl = locale === 'AR';
	const handleClick = () => onClick?.({stageId: _id, index});
	const tabStyles = getTabStyles(isActive, isLast, isFirst, activeBackgroundColor, isMediumScreen, isRtl);
	const arrowStyles = getArrowStyles(isActive, activeBackgroundColor, isMediumScreen, isRtl);
	const activeTextStyle = {...textStyle, c: isActive ? 'white' : 'primary.2'};

	return (
		<Flex
			key={_id}
			w={isMediumScreen ? '100%' : TAB_WIDTH}
			h={TAB_HEIGHT}
			bg={isActive ? activeBackgroundColor : DEFAULT_BG_COLOR}
			style={{...tabStyles, cursor: disabled ? 'default' : 'pointer'}}
			align="center"
			onClick={handleClick}
		>
			<Flex align="center" p="md" gap="md">
				<Text fz="18px" fw={600} c={isActive ? 'white' : 'black'}>
					{index + 1}
				</Text>

				<Flex direction="column" align="flex-start">
					<KbTruncatedText tooltipText={label} textSchema={activeTextStyle}>
						{label}
					</KbTruncatedText>

					<KbTruncatedText tooltipText={subLabel} textSchema={textStyle}>
						{subLabel}
					</KbTruncatedText>
				</Flex>
			</Flex>

			{!isLast && (
				<Box
					h={ARROW_SIZE}
					w={ARROW_SIZE}
					bg="inherit"
					right={isRtl ? '' : isMediumScreen ? '50%' : '-5%'}
					bottom={isMediumScreen ? '-15%' : undefined}
					top={isMediumScreen ? '' : '23px'}
					left={isRtl ? (isMediumScreen ? '50%' : '-5%') : ''}
					bdrs={0}
					style={arrowStyles}
				/>
			)}
		</Flex>
	);
};
