import {Dispatch, MutableRefObject, SetStateAction, useEffect} from 'react';

// detects when the user on the start of the stepper and shows buttons based on doc direction
export const useShowStepperButton = ({
	tabListRef,
	setShowLeftButton,
	setShowRightButton
}: {
	tabListRef: MutableRefObject<HTMLDivElement | null>;
	setShowLeftButton: Dispatch<SetStateAction<boolean>>;
	setShowRightButton: Dispatch<SetStateAction<boolean>>;
}): void => {
	const handleResizeSteeper = () => {
		return new ResizeObserver(() => {
			if (!tabListRef.current) {
				return;
			}
			if (tabListRef.current?.clientWidth === tabListRef.current?.scrollWidth) {
				setShowLeftButton(false);
				setShowRightButton(false);
			}
			if (tabListRef.current?.clientWidth < tabListRef.current?.scrollWidth && document.dir === 'ltr') {
				setShowRightButton(true);
			}
			if (tabListRef.current?.clientWidth < tabListRef.current?.scrollWidth && document.dir === 'rtl') {
				setShowLeftButton(true);
			}
		});
	};

	useEffect(() => {
		if (!tabListRef.current) return;
		const resizeObserver = handleResizeSteeper();
		resizeObserver.observe(tabListRef.current);

		return () => resizeObserver.disconnect();
	}, [tabListRef, setShowLeftButton, setShowRightButton]);
};
