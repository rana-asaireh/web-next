import {useEffect, useState} from 'react';
import {useWatch} from 'react-hook-form';

const useGetAllCheckboxClickedInCards = (): {
	listIds: string[];
} => {
	const [listIds, setListIds] = useState<string[]>([]);
	const watchedListCheckboxCards = useWatch({
		name: 'listCheckboxCards'
	}) as string[];
	useEffect(() => {
		setListIds(watchedListCheckboxCards);
	}, [watchedListCheckboxCards, useWatch]);

	return {listIds};
};

export default useGetAllCheckboxClickedInCards;
