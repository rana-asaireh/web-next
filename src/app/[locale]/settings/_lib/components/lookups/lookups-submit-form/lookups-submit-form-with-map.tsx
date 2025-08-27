'use client';

import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {InputSchema, KbInputsRenderer, KbMap} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';
import {SHOW_ON_MAP_KEY} from '@settings/_lib/constants/lookups.constant';

const LookupsSubmitFormWithMap = ({
	schemaForm
}: {
	schemaForm: InputSchema[];
}): ReactNode => {
	const {watch} = useFormContext();
	const showOnMap = watch(SHOW_ON_MAP_KEY) || [];
	const address = watch('address');

	return (
		<Stack>
			{schemaForm.map((schema) => (
				<KbInputsRenderer inputSchema={schema} key={schema.name} />
			))}

			{!!showOnMap.length && <KbMap address={address} />}
		</Stack>
	);
};

export default LookupsSubmitFormWithMap;
