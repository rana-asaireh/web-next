'use client';

import React from 'react';
import {FormProvider, useForm} from 'react-hook-form';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import useJbNumberOfListItems from '@core/ui/components/jb-number-of-list-items/hooks/use-jb-number-of-list-items';
import {useTranslations} from 'next-intl';
import {getNumberOfListItemsSchema} from '@core/utils/number-of-list-items-schema';
import {Flex} from '@mantine/core';

const JbNumberOfListItems = ({
	label,
	total
}: {
	label: string;
	total: number;
}): React.ReactElement => {
	const methods = useForm();
	const t = useTranslations('core');
	const numberOfListItemsSchema = getNumberOfListItemsSchema({t, label});
	const canShowNumberOfListItems = total > 10;
	const {updateNumberOfListItemsInUrl} = useJbNumberOfListItems({
		getValues: methods.getValues,
		setValue: methods.setValue
	});

	return (
		<>
			{canShowNumberOfListItems && (
				<Flex justify="flex-end">
					<FormProvider {...methods}>
						<form>
							<JbInputsRenderer
								key={numberOfListItemsSchema.name}
								inputSchema={numberOfListItemsSchema}
								onInputChange={updateNumberOfListItemsInUrl}
							/>
						</form>
					</FormProvider>
				</Flex>
			)}
		</>
	);
};

export default JbNumberOfListItems;
