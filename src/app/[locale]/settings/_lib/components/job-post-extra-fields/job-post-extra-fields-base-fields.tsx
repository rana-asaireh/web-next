'use client';

import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {
	getIsExportableSchema,
	getIsImportableSchema,
	getIsVisibleToJobSeekerSchema
} from '@settings/_lib/utils/job-post-extra-fields/job-post-extra-fields.schema';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

const JobPostExtraFieldsBaseFields = (): ReactNode => {
	const t = useTranslations('input_builder');
	const schemas = [
		getIsExportableSchema({t}),
		getIsImportableSchema({t}),
		getIsVisibleToJobSeekerSchema({t})
	];

	return (
		<Stack gap="sm">
			{schemas.map((schema, index) => (
				<KbInputsRenderer
					key={`${index}-${schema.name}`}
					inputSchema={schema}
				/>
			))}
		</Stack>
	);
};
export default JobPostExtraFieldsBaseFields;
