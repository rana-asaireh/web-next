import {Card, Text} from '@mantine/core';

const PostNumberBox = ({postNumber}: {postNumber?: number}): React.ReactNode => {
	return (
		<Card px="sm" py="xs" withBorder w="fit-content" bdrs="sm" bg="body" ta="center">
			<Text opacity="0.5">#{postNumber}</Text>
		</Card>
	);
};

export default PostNumberBox;
