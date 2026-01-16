import {ActionIcon, Box, Tabs, TabsList} from '@mantine/core';
import classes from './styles/kb-stepper-tab.module.css';
import {IconChevronLeft, IconChevronRight} from '@tabler/icons-react';
import {useEffect, useState, useRef, useLayoutEffect, RefObject} from 'react';

import {scrollButtonClicked} from './utils/kb-stepper-tabs-utils';
import {useScrollIntoView} from '@mantine/hooks';
import {KbStepperTab} from './kb-stepper-tab';
import {useShowStepperButton} from '@bloovo/web-core/ui';
import {IKbStepperTabsProps} from '@core-adapter/_lib/components/kb-stepper-tabs/model/kb-stepper-tab.interface';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbStepperTabMobile} from '@core-adapter/_lib/components/kb-stepper-tabs/kb-stepper-tab-mobile';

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
	tabsList = [],
	size = 'lg',
	activeStep,
	disabled,
	showCount = false,
	onClick,
	withAscCount = true,
	backgroundColor = '#f6f7fb',
	activeBackgroundColor = '#f6f7fb',
	textSchema
}: IKbStepperTabsProps): React.ReactNode => {
	const {isMediumScreen} = useScreen();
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

	const [wrappedIndices, setWrappedIndices] = useState<number[]>([]);
	const [endOfLineIndices, setEndOfLineIndices] = useState<number[]>([]);
	const tabsRefs = useRef<Map<number, HTMLButtonElement | null>>(new Map());
	const resizeRef = useRef<HTMLDivElement>(null);

	const checkWrappedTabs = () => {
		const newStarts: number[] = [];
		let prevTop = -1;

		// Sort keys to ensure order
		const indices = Array.from(tabsRefs.current.keys()).sort((a, b) => a - b);

		indices.forEach((index) => {
			const node = tabsRefs.current.get(index);
			if (!node) return;

			const currentTop = node.offsetTop;

			if (index === 0) {
				prevTop = currentTop;

				return;
			}

			// If current tab is lower than the previous one, it's a new line
			if (currentTop > prevTop) {
				newStarts.push(index);
				prevTop = currentTop; // Update baseline for next items
			} else if (currentTop < prevTop) {
				// Should not happen in standard flow, but update baseline just in case
				prevTop = currentTop;
			}
		});

		setWrappedIndices(newStarts);
		// End of line is the item before a Wrapped item
		// We also consider the very last item as a potential end of line if strictly needed,
		// but typically stepper flows end flat. The user specifically asked for "the last one in the row",
		// which implies rows that break.
		setEndOfLineIndices(newStarts.map((i) => i - 1));
	};

	useLayoutEffect(() => {
		checkWrappedTabs();

		const resizeObserver = new ResizeObserver(() => {
			checkWrappedTabs();
		});

		if (resizeRef.current) {
			resizeObserver.observe(resizeRef.current);
		}

		return () => resizeObserver.disconnect();
	}, [tabsList?.length, activeStep]);

	const handleTabClick = ({stageId, index}: {stageId: string; index: number}) => {
		if (onClick) {
			onClick({stageId, index});
		}
	};

	useEffect(() => {
		scrollIntoView({alignment: 'center'});
	}, [activeStep, tabsList?.length]);

	const tabStyle = {
		...(backgroundColor && {'--tab-bg-color': backgroundColor}),
		...(activeBackgroundColor && {
			'--tab-active-bg-color': activeBackgroundColor
		})
	} as React.CSSProperties;

	return (
		<Box ref={resizeRef} className={` ${classes.container}`}>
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

			{isMediumScreen ? (
				<KbStepperTabMobile
					scrollableRef={scrollableRef}
					activeStep={activeStep}
					tabsList={tabsList}
					showCount={showCount}
					disabled={disabled}
					targetRef={targetRef}
					handleTabClick={handleTabClick}
					tabStyle={tabStyle}
					withAscCount={withAscCount}
				/>
			) : (
				<Tabs activateTabWithKeyboard={false} variant="unstyled" value={activeStep} classNames={classes}>
					<TabsList>
						{tabsList?.map((tab, index) => {
							const {_id} = tab;

							return (
								<KbStepperTab
									key={_id}
									tab={tab}
									showIcon={index !== 0 && !wrappedIndices.includes(index)}
									showCount={showCount}
									disabled={disabled || tab?.disabled}
									ref={(node) => {
										tabsRefs.current.set(index, node);
										if (activeStep === _id) {
											if (targetRef) {
												(targetRef as RefObject<HTMLButtonElement | null>).current = node;
											}
										}
									}}
									isStartOfLine={wrappedIndices.includes(index)}
									isEndOfLine={endOfLineIndices.includes(index)}
									onClick={() =>
										handleTabClick({
											stageId: _id,
											index
										})
									}
									withAscCount={withAscCount}
									index={index}
									tabStyle={tabStyle}
									textSchema={textSchema}
									size={size}
								/>
							);
						})}
					</TabsList>
				</Tabs>
			)}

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
