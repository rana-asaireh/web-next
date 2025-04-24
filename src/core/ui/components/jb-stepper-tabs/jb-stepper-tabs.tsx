'use client';

import {ActionIcon, Box, ScrollArea, Tabs, TabsList} from '@mantine/core';
import classes from '@core/ui/components/jb-stepper-tabs/styles/jb-stepper-tab.module.css';
import StepperTab from '@core/ui/components/jb-stepper-tabs/jb-stepper-tab';
import {IconChevronLeft, IconChevronRight} from '@tabler/icons-react';
import {useEffect, useState} from 'react';

import {
	scrollButtonClicked,
	scrollHandler
} from './utils/jb-stepper-tabs-utils';
import {useShowStepperButton} from '@core/ui/components/jb-stepper-tabs/hooks/use-show-stepper-btn';
import {IJbStepperTab} from '../jb-stepper/models/stepper-tab.interface';
import {useScrollIntoView} from '@mantine/hooks';

const JbStepperTabs = ({
	tabsList,
	size,
	activeStep,
	disabled,
	showCount = true,
	offsetScrollbars = 'x',
	onClick
}: {
	tabsList?: IJbStepperTab[];
	size?: 'sm' | 'md' | 'lg';
	activeStep: string;
	disabled?: boolean;
	showCount?: boolean;
	offsetScrollbars?: boolean | 'x' | 'y';
	onClick?: ({stageId, index}: {stageId: string; index: number}) => void;
}): React.ReactNode => {
	const [showLeftButton, setShowLeftButton] = useState(false);
	const [showRightButton, setShowRightButton] = useState(false);
	const {scrollIntoView, targetRef, scrollableRef} = useScrollIntoView<
		HTMLButtonElement,
		HTMLDivElement
	>({axis: 'x'});
	useShowStepperButton({
		tabListRef: scrollableRef,
		setShowLeftButton,
		setShowRightButton
	});

	const handleTabClick = ({
		stageId,
		index
	}: {
		stageId: string;
		index: number;
	}) => {
		if (onClick) {
			onClick({stageId, index});
		}
	};

	useEffect(() => {
		scrollIntoView({alignment: 'center'});
	}, [activeStep, tabsList?.length]);

	return (
		<Box className={`${classes[size || 'lg']} ${classes.container}`}>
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
				<Tabs
					activateTabWithKeyboard={false}
					variant="unstyled"
					value={activeStep}
					classNames={classes}
				>
					<TabsList grow>
						{tabsList?.map((tab, index) => {
							const {_id} = tab;

							return (
								<StepperTab
									key={_id}
									tab={tab}
									showIcon={index !== 0}
									showCount={showCount}
									disabled={disabled || tab?.disabled}
									ref={
										activeStep === _id
											? targetRef
											: undefined
									}
									onClick={() =>
										handleTabClick({
											stageId: _id,
											index
										})
									}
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

export default JbStepperTabs;
