'use client';

import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import {Stack, Text} from '@mantine/core';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {ILocation} from '@settings/_lib/models/locations-interface';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {getLocationSchemaForm} from '@settings/_lib/utils/locations-schema';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {handleFormErrors} from '@/core/error/error';
import {removeEmptyFields} from '@/core/utils/other/form';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {useEffect} from 'react';
import {useLocationItemForm} from './hooks/use-location-item-form';
import JbMap from '@/core/ui/components/jb-map/jb-map';

const EditLocationItemForm = ({
	opened,
	locationItem,
	t,
	close
}: {
	opened: boolean;
	locationItem?: ILocation;
	t: ITranslateFunction;
	close: () => void;
}): React.ReactNode => {
	const {error, loading, editLocationItem} = useLocationItemForm({t});
	const schemaForm = getLocationSchemaForm({t});

	const handleEdit = async (fieldData: FieldValues) => {
		removeEmptyFields({data: fieldData});
		if (locationItem?._id)
			await editLocationItem({
				locationId: locationItem?._id,
				fieldData,
				closeLocationModal: close
			});
	};
	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: schemaForm
			})
		)
	});
	const address = methods.watch('mapLocation');

	useEffect(() => {
		methods.reset(locationItem);
	}, [locationItem]);

	return (
		<FormProvider {...methods}>
			<JbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					submitLabel: t('submit'),
					closeLabel: t('cancel'),
					title: t('edit_location')
				}}
				isModalFooterDisabled={loading}
				opened={opened}
				setOpened={close}
				onSubmitClick={methods.handleSubmit(
					handleEdit,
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

export default EditLocationItemForm;
