import {Skeleton} from '@mantine/core';

const HeaderUserInfoMenuLoading = (): React.ReactNode => {
	return (
		<>
			<Skeleton width={90} height={10} mb="sm" />
			<Skeleton width={90} height={10} />
		</>
	);
};

export default HeaderUserInfoMenuLoading;
