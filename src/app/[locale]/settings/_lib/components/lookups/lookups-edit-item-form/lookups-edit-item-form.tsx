'use client';

import {FieldValues, FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ILookupModalDefaultProps} from '@settings/_lib/models/lookups.interface';
import useLookupItemActions from '@settings/_lib/hooks/use-lookup-item-actions';
import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {SHOW_ON_MAP_KEY} from '@settings/_lib/constants/lookups.constant';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {LookupsType} from '@settings/_lib/models/lookups.type';

const EditLookupsItemForm = ({
	close,
	t,
	formInputsSchema,
	SubmitLookupFormComponent,
	opened,
	item,
	lookupType,
	normalizeLookupValue
}: ILookupModalDefaultProps): React.ReactNode => {
	const schemaForm = formInputsSchema({
		t,
		lookupType: lookupType as LookupsType
	});
	const {editItem, loading, error} = useLookupItemActions({
		item,
		schema: schemaForm,
		normalizeValue: normalizeLookupValue,
		t,
		close
	});

	const methods = useZodForm({
		inputSchema: schemaForm,
		defaultValues: {
			...item,
			_id: item?._id,
			show_on_map: item?.show_on_map ? [SHOW_ON_MAP_KEY] : []
		}
	});

	const handleEditLookupItem = async (
		fieldData: FieldValues
	): Promise<void> => {
		await editItem({id: fieldData._id, fieldData});
	};

	return (
		<FormProvider {...methods}>
			<KbModal
				modalSchema={{
					size: 'md',
					submitLabel: t('save_changes'),
					closeLabel: t('cancel'),
					closeIcon: true,
					title: t('update'),
					growSubmitButtons: false
				}}
				isModalFooterDisabled={loading}
				opened={opened}
				setOpened={close}
				onCloseModal={close}
				onSubmitClick={methods.handleSubmit(
					handleEditLookupItem,
					handleFormErrors
				)}
				allowedUserTypes={[USER_TYPE.ADMIN]}
			>
				<Stack>
					<SubmitLookupFormComponent schemaForm={schemaForm} />
					{error?.message && (
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error.message}
							</Text>
						</KbBlockquoteMessage>
					)}
				</Stack>
			</KbModal>
		</FormProvider>
	);
};

export default EditLookupsItemForm;
