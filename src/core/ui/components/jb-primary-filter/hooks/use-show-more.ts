import {useState} from 'react';

const useShowMore = ({
	defaultLimit = 5
}: {
	defaultLimit?: number;
}): {
	visibleOptionsCount: number;
	showMore: (total: number) => void;
	showLess: () => void;
} => {
	const [visibleOptionsCount, setVisibleOptionsCount] =
		useState(defaultLimit);

	const showMore = (total: number) => {
		setVisibleOptionsCount(total);
	};

	const showLess = () => {
		setVisibleOptionsCount(defaultLimit);
	};

	return {visibleOptionsCount, showMore, showLess};
};

export default useShowMore;
