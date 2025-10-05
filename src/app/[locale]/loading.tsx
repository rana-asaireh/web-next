import Image from 'next/image';
import PageLoader from '@public/svg/page-loader.svg';
import {Flex} from '@mantine/core';

export default function PageLoading(): React.ReactNode {
	return (
		<Flex justify="center" align="center" mih="100vh">
			<Image src={PageLoader} alt="Loading..." height={65} width={65} />
		</Flex>
	);
}
