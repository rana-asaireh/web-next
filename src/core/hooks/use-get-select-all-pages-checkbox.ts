import {useEffect, useState} from 'react';
import {useWatch} from 'react-hook-form';

const useGetSelectAllPagesCheckbox = (): {
	isSelectAllPagesSelected: boolean;
} => {
	const [isSelectAllPagesSelected, setSelectAllPagesSelected] =
		useState<boolean>(false);

	const watchedSelectAllPagesCheckbox = useWatch({
		name: 'selectAllPages'
	});

	useEffect(() => {
		setSelectAllPagesSelected(!!watchedSelectAllPagesCheckbox?.length);
	}, [watchedSelectAllPagesCheckbox]);

	return {isSelectAllPagesSelected};
};

export default useGetSelectAllPagesCheckbox;
