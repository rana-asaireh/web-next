import React from 'react';

const TopSearchWrapper: React.FC<{
	children?: React.ReactNode;
	children2?: React.ReactNode;
}> = ({children, children2}) => {
	return (
		<>
			{children}
			{children2}
		</>
	);
};

export default TopSearchWrapper;
