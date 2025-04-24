'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useForm, FormProvider} from 'react-hook-form';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {Box} from '@mantine/core';
import {listStatusDropdownSchema} from '@/core/utils/list-status-dropdown-schema';

const ListStatusDropdown = (): React.ReactElement => {
	const t = useTranslations('core');
	const listStatusSchema = listStatusDropdownSchema({t});
	const methods = useForm();

	return (
		<FormProvider {...methods}>
			<Box w="200">
				{listStatusSchema.map((inputSchema: InputSchema) => (
					<JbInputsRenderer
						key={inputSchema.name}
						inputSchema={inputSchema}
					/>
				))}
			</Box>
		</FormProvider>
	);
};

export default ListStatusDropdown;
