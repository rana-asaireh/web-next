'use client';

import {Stack, Text} from '@mantine/core';
import {ILocation} from '@settings/_lib/models/locations-interface';
import {FieldValues, FormProvider} from 'react-hook-form';
import {getLocationSchemaForm} from '@settings/_lib/utils/locations-schema';
import {useEffect} from 'react';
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
	const methods = useZodForm({
		inputSchema: schemaForm
	});
	const address = methods.watch('mapLocation');

	useEffect(() => {
		methods.reset(locationItem);
	}, [locationItem]);

	return (
		<FormProvider {...methods}>
			<KbModal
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

export default EditLocationItemForm;
