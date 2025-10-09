import {useRef, useEffect, useState, RefObject} from 'react';

/**
 * Custom hook to measure and track the scroll height of content,
 * useful for matching sidebar height dynamically to content.
 *
 * @returns {object} { ref, contentHeight }
 */
export const useContentHeight = ({
	children
}: {
	children: React.ReactNode;
}): {
	contentRef: RefObject<HTMLDivElement | null>;
	contentHeight: number | 'auto';
} => {
	const [contentHeight, setContentHeight] = useState<number | 'auto'>('auto');
	const contentRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (contentRef.current) {
			setContentHeight(contentRef.current.scrollHeight);
		}
	}, [children]);

	return {contentRef, contentHeight};
};
