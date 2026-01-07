import {ActionIcon, Box, ScrollArea, Tabs, TabsList, TextProps} from '@mantine/core';
import classes from './styles/kb-stepper-tab.module.css';
import {IconChevronLeft, IconChevronRight} from '@tabler/icons-react';
import {useEffect, useState} from 'react';

import {scrollButtonClicked, scrollHandler} from './utils/kb-stepper-tabs-utils';
import {useScrollIntoView} from '@mantine/hooks';
import {KbStepperTab} from './kb-stepper-tab';
import {IKbStepperTab, useShowStepperButton} from '@bloovo/web-core/ui';

/**
 * Renders a stepper tabs component.
 *
 * @param {object} props - The component's props.
 * @param {IKbStepperTab[]} [props.tabsList] - An array of tab objects to display.
 * @param {'sm' | 'md' | 'lg'} [props.size='lg'] - The size of the stepper tabs.
 * @param {string} props.activeStep - The ID of the currently active tab.
 * @param {boolean} [props.disabled=false] - Whether the stepper tabs are disabled.
 * @param {boolean} [props.showCount=true] - Whether to show the count in the tab.
 * @param {boolean | 'x' | 'y'} [props.offsetScrollbars='x'] - Whether to offset scrollbars, or on which axis.
 * @param {({stageId, index}: {stageId: string; index: number}) => void} [props.onClick] - Callback function when a tab is clicked.
 * @returns {React.ReactNode} The rendered stepper tabs component.
 *
 * @example
 * ```tsx
 * const tabs = [
 *   { _id: 'step1', label: 'Step 1', count: 3 },
 *   { _id: 'step2', label: 'Step 2', count: 5, disabled: true },
 *   { _id: 'step3', label: 'Step 3' },
 * ];
 *
 * const [active, setActive] = useState('step1');
 *
 * <KbStepperTabs
 *   tabsList={tabs}
 *   activeStep={active}
 *   onClick={({ stageId }) => setActive(stageId)}
 *   size="md"
 * />
 * ```
 */

export const KbStepperTabs = ({
	tabsList,
	size = 'lg',
	activeStep,
	disabled,
	showCount = true,
	offsetScrollbars = 'x',
	onClick,
	withAscCount = false,
	backgroundColor,
	activeBackgroundColor,
	textSchema
}: {
	tabsList?: IKbStepperTab[];
	size?: 'sm' | 'md' | 'lg';
	activeStep?: string;
	disabled?: boolean;
	showCount?: boolean;
	offsetScrollbars?: boolean | 'x' | 'y';
	onClick?: ({stageId, index}: {stageId: string; index: number}) => void;
	withAscCount?: boolean;
	backgroundColor?: string;
	activeBackgroundColor?: string;
	textSchema?: TextProps;
}): React.ReactNode => {
	const [showLeftButton, setShowLeftButton] = useState(false);
	const [showRightButton, setShowRightButton] = useState(false);
	const {scrollIntoView, targetRef, scrollableRef} = useScrollIntoView<HTMLButtonElement, HTMLDivElement>({
		axis: 'x'
	});
	useShowStepperButton({
		tabListRef: scrollableRef,
		setShowLeftButton,
		setShowRightButton
	});

	const handleTabClick = ({stageId, index}: {stageId: string; index: number}) => {
		if (onClick) {
			onClick({stageId, index});
		}
	};

	useEffect(() => {
		scrollIntoView({alignment: 'center'});
	}, [activeStep, tabsList?.length]);

	return (
		<Box className={`${classes[size]} ${classes.container}`}>
			{showLeftButton && (
				<Box className={classes.leftArrow}>
					<ActionIcon
						variant="filled"
						color="white"
						className={classes['mantine-ActionIcon-root']}
						size="xs"
						radius="xl"
						onClick={() => {
							scrollButtonClicked('left', scrollableRef);
						}}
					>
						<IconChevronLeft size={15} />
					</ActionIcon>
				</Box>
			)}
			<ScrollArea
				scrollbarSize={8}
				offsetScrollbars={offsetScrollbars}
				type="auto"
				viewportRef={scrollableRef}
				viewportProps={{
					onScroll: (e) => {
						scrollHandler(e, setShowLeftButton, setShowRightButton);
					}
				}}
				classNames={classes}
			>
				<Tabs activateTabWithKeyboard={false} variant="unstyled" value={activeStep} classNames={classes}>
					<TabsList grow>
						{tabsList?.map((tab, index) => {
							const {_id} = tab;

							return (
								<KbStepperTab
									key={_id}
									tab={tab}
									showIcon={index !== 0}
									showCount={showCount}
									disabled={disabled || tab?.disabled}
									ref={activeStep === _id ? targetRef : undefined}
									onClick={() =>
										handleTabClick({
											stageId: _id,
											index
										})
									}
									withAscCount={withAscCount}
									index={index}
									backgroundColor={backgroundColor}
									activeBackgroundColor={activeBackgroundColor}
									textSchema={textSchema}
								/>
							);
						})}
					</TabsList>
				</Tabs>
			</ScrollArea>
			{showRightButton && (
				<Box className={classes.rightArrow}>
					<ActionIcon
						variant="filled"
						color="white"
						className={classes['mantine-ActionIcon-root']}
						size="xs"
						radius="xl"
						onClick={() => {
							scrollButtonClicked('right', scrollableRef);
						}}
						autoContrast={false}
					>
						<IconChevronRight size={15} />
					</ActionIcon>
				</Box>
			)}
		</Box>
	);
};
