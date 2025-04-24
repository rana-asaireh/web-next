'use client';

import {Pagination} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useEffect, useState} from 'react';

const JbPaginationNumbers = ({
	value,
	total,
	disabled = false,
	onChange
}: {
	value: number;
	total: number;
	disabled?: boolean;
	onChange?: ({page}: {page: number}) => void;
}): React.ReactNode => {
	const [page, setPage] = useState(value || 1);

	useEffect(() => {
		setPage(value);
	}, [value]);

	const handlePageChanged = (page: number) => {
		setPage(page);
		if (onChange) {
			onChange({page});
		}
	};

	return (
		<Pagination
			value={page}
			total={total}
			size="md"
			radius="xs"
			c={LAYOUT_COLORS.SUB_HEADING}
			disabled={disabled}
			hideWithOnePage={true}
			onChange={(page) => handlePageChanged(page)}
		/>
	);
};

export default JbPaginationNumbers;
