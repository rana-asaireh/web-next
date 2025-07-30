'use client';

import {Stack, Text} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {getLocationSchemaForm} from '@settings/_lib/utils/locations-schema';
import {useLocationItemForm} from './hooks/use-location-item-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {handleFormErrors} from '@bloovo/web-core/error';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	KbModal,
	KbInputsRenderer,
	KbMap,
	KbBlockquoteMessage
} from '@bloovo/web-core/ui';
import {removeEmptyFields} from '@bloovo/web-core/utils';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const AddLocationItemForm = ({
	close,
	t,
	opened
}: {
	close: () => void;
	t: ITranslateFunction;
	opened: boolean;
}): React.ReactNode => {
	const schemaForm = getLocationSchemaForm({t});
	const {error, loading, addLocationItem} = useLocationItemForm({t});
	const handleAddLocation = async (fieldData: FieldValues): Promise<void> => {
		removeEmptyFields({data: fieldData});
		await addLocationItem({fieldData, closeLocationModal: close});
	};
	const methods = useZodForm({
		inputSchema: schemaForm
	});
	const address = methods.watch('mapLocation');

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
				isModalFooterDisabled={loading}
				opened={opened}
				setOpened={close}
				onSubmitClick={methods.handleSubmit(
					handleAddLocation,
					handleFormErrors
				)}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<Stack>
					{schemaForm.map((schema) => (
						<KbInputsRenderer
							inputSchema={schema}
							key={schema.name}
						/>
					))}
					<KbMap address={address} />
				</Stack>
				{error?.message && (
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>
							{error?.message}
						</Text>
					</KbBlockquoteMessage>
				)}
			</KbModal>
		</FormProvider>
	);
};

export default AddLocationItemForm;
