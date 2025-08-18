'use client';

import {Stack} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbModal, KbInputsRenderer} from '@bloovo/web-core/ui';
import {removeEmptyFields} from '@bloovo/web-core/utils';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getLookupSchemaForm} from '@settings/_lib/utils/lookups-schema';

const EditLookupItemForm = ({
	close,
	t,
	opened
}: {
	close: () => void;
	t: ITranslateFunction;
	opened: boolean;
}): React.ReactNode => {
	const schemaForm = getLookupSchemaForm({t});
	const handleAddLocation = async (fieldData: FieldValues): Promise<void> => {
		removeEmptyFields({data: fieldData});
	};
	const methods = useZodForm({
		inputSchema: schemaForm
	});

	return (
		<FormProvider {...methods}>
			<KbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					submitLabel: t('submit'),
					closeLabel: t('cancel'),
					title: t('add_new_location')
				}}
				opened={opened}
				setOpened={close}
				onSubmitClick={methods.handleSubmit(
					handleAddLocation,
					handleFormErrors
				)}
				allowedUserTypes={[USER_TYPE.ADMIN]}
			>
				<Stack>
					{schemaForm.map((schema) => (
						<KbInputsRenderer
							inputSchema={schema}
							key={schema.name}
						/>
					))}
				</Stack>
			</KbModal>
		</FormProvider>
	);
};

export default EditLookupItemForm;
