import {Ref, RefObject, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {useScrollIntoView} from '@mantine/hooks';
import {useShowStepperButton} from '@bloovo/web-core/ui';
import {IKbStepperTab} from '@core-adapter/_lib/components/kb-stepper-tabs/model/kb-stepper-tab.interface';

export const useKbStepperTabs = ({
	tabsList,
	activeStep,
	onClick,
	backgroundColor,
	activeBackgroundColor
}: {
	tabsList?: IKbStepperTab[];
	activeStep?: string;
	onClick?: ({stageId, index}: {stageId: string; index: number}) => void;
	backgroundColor?: string;
	activeBackgroundColor?: string;
}): {
	resizeRef?: Ref<HTMLDivElement> | undefined;
	tabStyle: React.CSSProperties;
	showLeftButton: boolean;
	showRightButton: boolean;
	targetRef: RefObject<HTMLButtonElement | null>;
	wrappedIndices: number[];
	endOfLineIndices: number[];
	handleTabClick: ({stageId, index}: {stageId: string; index: number}) => void;
	scrollableRef: RefObject<HTMLDivElement | null>;
	tabsRefs: RefObject<Map<number, HTMLButtonElement | null>>;
} => {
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
	const resizeRef = useRef<HTMLDivElement | null>(null);

	const checkWrappedTabs = () => {
		const newStarts: number[] = [];
		let prevTop = -1;

		// Get all tab indices in order to process them in sequence
		const orderedTabIndices = Array.from(tabsRefs.current.keys()).sort((a, b) => a - b);
		orderedTabIndices.forEach((index) => {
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
		// The end of a line is the tab just before a wrapped tab.
		// Also includes the last tab if needed for multi-row layouts.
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

	return {
		resizeRef,
		tabStyle,
		showLeftButton,
		showRightButton,
		targetRef,
		wrappedIndices,
		endOfLineIndices,
		handleTabClick,
		scrollableRef,
		tabsRefs
	};
};
