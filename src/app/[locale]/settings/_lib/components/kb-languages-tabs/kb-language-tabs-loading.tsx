import {Group, Skeleton} from '@mantine/core';
import {ReactNode} from 'react';

const KbLanguagesTabsLoading = (): ReactNode => {
	return (
		<Group gap="xl">
			{Array(3)
				.fill(0)
				.map((_, index) => (
					<Skeleton
						key={`language-tab-loading-${index}`}
						height={20}
						width={70}
					/>
				))}
		</Group>
	);
};

export default KbLanguagesTabsLoading;
