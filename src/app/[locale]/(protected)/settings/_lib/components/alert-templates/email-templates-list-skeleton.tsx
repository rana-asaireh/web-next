import {ReactNode} from 'react';
import {Stack, Paper, Skeleton} from '@mantine/core';

const SKELETON_CATEGORIES_COUNT = 6;

const SKELETON_ITEMS_PER_CATEGORY = 4;

/**
 * Skeleton loading component for email templates list.
 * Mimics the structure of EmailTemplatesList with category papers and template items.
 */
const EmailTemplatesListSkeleton = (): ReactNode => {
	return (
		<Stack gap="md">
			{Array.from({length: SKELETON_CATEGORIES_COUNT}).map((_, categoryIndex) => (
				<Paper key={categoryIndex} withBorder p="md" radius="md" mah={300}>
					<Stack gap="sm">
						{/* Category title skeleton */}
						<Skeleton height={20} width="40%" radius="sm" />

						{/* Template items skeleton */}
						<Stack gap="xs">
							{Array.from({length: SKELETON_ITEMS_PER_CATEGORY}).map((_, itemIndex) => (
								<Skeleton key={itemIndex} height={32} radius="sm" />
							))}
						</Stack>
					</Stack>
				</Paper>
			))}
		</Stack>
	);
};

export default EmailTemplatesListSkeleton;
