'use client';

import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbError} from '@bloovo/web-core/ui';
import {Box, Text} from '@mantine/core';

export default function Error({
	error
}: {
	error?: Error & {digest?: string};
}): React.ReactNode {
	return (
		<Box>
			<KbError>
				<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
			</KbError>
		</Box>
	);
}
