import {useWindowScroll} from '@mantine/hooks';
import {useEffect} from 'react';
import {isClient} from '@/core/utils/general';

const JbScrollToTopWrapper = ({
	children,
	dependencyKeys = []
}: {
	children: React.ReactNode;
	dependencyKeys?: string[] | boolean[];
}): React.ReactNode => {
	const [, scrollTo] = useWindowScroll();

	useEffect(() => {
		if (isClient) {
			scrollTo({y: 0});
		}
	}, [...(dependencyKeys as string[])]);

	return <>{children}</>;
};

export default JbScrollToTopWrapper;
