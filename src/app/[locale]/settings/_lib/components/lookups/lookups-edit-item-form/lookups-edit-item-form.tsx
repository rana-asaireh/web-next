'use client';

import {FieldValues, FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbBlockquoteMessage, KbModal} from '@bloovo/web-core/ui';
import {removeEmptyFields} from '@bloovo/web-core/utils';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ILookupModalDefaultProps} from '@settings/_lib/models/lookups.interface';
import useDropdownItemActions from '@settings/_lib/hooks/use-dropdown-item-actions';
import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {SHOW_ON_MAP_KEY} from '@settings/_lib/constants/lookups.constant';
import LookupsFormModalFooter from '../lookups-form-modal-footer/lookups-form-modal-footer';

const EditLookupsItemForm = ({
	close,
	t,
	formInputsSchema,
	SubmitFormComponent,
	opened,
	item,
	lookupType,
	normalizeLookupValue
}: ILookupModalDefaultProps): React.ReactNode => {
	const schemaForm = formInputsSchema({
		t,
		lookupType: lookupType as string
	});
	const {editItem, loading, error} = useDropdownItemActions({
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
		removeEmptyFields({data: fieldData});
		await editItem({id: fieldData._id, fieldData});
	};

	return (
		<FormProvider {...methods}>
			<KbModal
				modalSchema={{
					size: 'md',
					growSubmitButtons: true,
					submitLabel: t('save_changes'),
					closeLabel: t('cancel'),
					closeIcon: true,
					title: t('update'),
					footer: (
						<LookupsFormModalFooter
							submitLabel={t('save_changes')}
							onClose={close}
							onSubmit={methods.handleSubmit(
								handleEditLookupItem,
								handleFormErrors
							)}
							loading={loading}
						/>
					)
				}}
				isModalFooterDisabled={loading}
				opened={opened}
				setOpened={close}
				onSubmitClick={methods.handleSubmit(
					handleEditLookupItem,
					handleFormErrors
				)}
				allowedUserTypes={[USER_TYPE.ADMIN]}
			>
				<Stack>
					<SubmitFormComponent schemaForm={schemaForm} />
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
