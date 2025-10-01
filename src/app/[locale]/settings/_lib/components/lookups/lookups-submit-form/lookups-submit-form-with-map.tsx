'use client';

import {ReactNode, useState} from 'react';
import {Flex, Stack} from '@mantine/core';
import {
	InputSchema,
	KbButton,
	KbInputsRenderer,
	KbMap
} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';
import {SHOW_ON_MAP_KEY} from '@settings/_lib/constants/lookups.constant';
import {useTranslations} from 'next-intl';

const LookupsSubmitFormWithMap = ({
	schemaForm
}: {
	schemaForm: InputSchema[];
}): ReactNode => {
	const t = useTranslations('lookups');
	const {watch} = useFormContext();
	const [address, setAddress] = useState<string | undefined>(
		watch('address')
	);
	const showOnMap = watch(SHOW_ON_MAP_KEY) || [];

	// Split schemas into "all except last" and "last"
	// assuming the last schema is shown on map input
	// to be able to show the search button next to it
	const restSchemas = schemaForm.slice(0, -1);
	const mapInputSchema = schemaForm[schemaForm.length - 1];

	return (
		<Stack>
			{restSchemas.map((schema) => (
				<KbInputsRenderer inputSchema={schema} key={schema.name} />
			))}

			<Flex justify="space-between" align="center">
				{mapInputSchema && (
					<KbInputsRenderer
						inputSchema={mapInputSchema}
						key={mapInputSchema.name}
					/>
				)}
				{!!showOnMap.length && (
					<KbButton
						schema={{
							label: t('search'),
							fullWidth: false,
							radius: 'md'
						}}
						onClick={() => setAddress(watch('address'))}
					/>
				)}
			</Flex>

			{!!showOnMap.length && (
				<KbMap address={address as string} zoom={13} />
			)}
		</Stack>
	);
};

export default LookupsSubmitFormWithMap;
