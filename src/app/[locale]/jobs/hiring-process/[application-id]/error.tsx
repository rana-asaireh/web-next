'use client';

import JbError from '@/core/ui/components/jb-error/jb-error';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Box, Text} from '@mantine/core';

export default function Error({
	error
}: {
	error?: Error & {digest?: string};
}): React.ReactNode {
	return (
		<Box>
			<JbError>
				<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
			</JbError>
		</Box>
	);
}
