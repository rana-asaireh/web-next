'use client';

import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';
import {SimpleGrid} from '@mantine/core';

const InviewsTargetProfileSubmitForm = ({
	inviewsTargetProfileSchema
}: {
	inviewsTargetProfileSchema: InputSchema[];
}): ReactNode => {
	return (
		<SimpleGrid cols={{base: 1, sm: 2}} px="lg" pt="lg">
			{inviewsTargetProfileSchema.map((schema) => {
				return (
					<KbInputsRenderer key={schema.name} inputSchema={schema} />
				);
			})}
		</SimpleGrid>
	);
};

export default InviewsTargetProfileSubmitForm;
