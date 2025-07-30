import {Title} from '@mantine/core';
import React from 'react';

const ReviewerNameTitle: React.FC<{
	primaryName?: string;
	secondaryInfo?: string;
}> = ({primaryName, secondaryInfo}) => {
	return (
		<Title fz="sm" tt="capitalize">
			{secondaryInfo
				? `${primaryName} - ${secondaryInfo}`
				: primaryName || ''}
		</Title>
	);
};

export default ReviewerNameTitle;
