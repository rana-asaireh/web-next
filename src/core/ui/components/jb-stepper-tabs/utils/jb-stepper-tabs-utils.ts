import {Dispatch, MutableRefObject, SetStateAction} from 'react';

// detects if scroll buttons should be visible
export const scrollHandler = (
	e: React.UIEvent<HTMLElement>,
	setShowLeftButton: Dispatch<SetStateAction<boolean>>,
	setShowRightButton: Dispatch<SetStateAction<boolean>>
): void => {
	let isLeftDisabled = Math.floor(e.currentTarget?.scrollLeft) === 0;
	let isRightDisabled = false;
	const newScrollLeft =
		document.dir === 'rtl'
			? -e.currentTarget.scrollLeft
			: e.currentTarget.scrollLeft;

	if (
		e.currentTarget.scrollWidth -
			Math.round(newScrollLeft + e.currentTarget.clientWidth) <=
		1
	) {
		isRightDisabled = true;
	}
	if (document.dir === 'rtl') {
		const isLeftDisabledValue = isLeftDisabled;
		isLeftDisabled = isRightDisabled;
		isRightDisabled = isLeftDisabledValue;
	}

	setShowLeftButton(!isLeftDisabled);
	setShowRightButton(!isRightDisabled);
};
// scroll to the left or right direction
export const scrollButtonClicked = (
	scrollDirection: 'left' | 'right',
	{current}: MutableRefObject<HTMLDivElement | null>
): void => {
	if (current) {
		if (scrollDirection === 'left') {
			current.scrollTo({
				left: current.scrollLeft - 150,
				top: 0,
				behavior: 'smooth'
			});
		}
		if (scrollDirection === 'right') {
			current.scrollTo({
				left: current.scrollLeft + 150,
				top: 0,
				behavior: 'smooth'
			});
		}
	}
};
