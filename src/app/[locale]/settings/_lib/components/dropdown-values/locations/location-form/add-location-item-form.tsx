'use client';

import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import {Stack, Text} from '@mantine/core';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {removeEmptyFields} from '@/core/utils/other/form';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {handleFormErrors} from '@/core/error/error';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {getLocationSchemaForm} from '@settings/_lib/utils/locations-schema';
import {useLocationItemForm} from './hooks/use-location-item-form';
import JbMap from '@/core/ui/components/jb-map/jb-map';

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
	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: schemaForm
			})
		)
	});
	const address = methods.watch('mapLocation');

	return (
		<FormProvider {...methods}>
			<JbModal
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
			>
				<Stack>
					{schemaForm.map((schema) => (
						<JbInputsRenderer
							inputSchema={schema}
							key={schema.name}
						/>
					))}
					<JbMap address={address} />
				</Stack>
				{error?.message && (
					<JbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>
							{error?.message}
						</Text>
					</JbBlockquoteMessage>
				)}
			</JbModal>
		</FormProvider>
	);
};

export default AddLocationItemForm;
