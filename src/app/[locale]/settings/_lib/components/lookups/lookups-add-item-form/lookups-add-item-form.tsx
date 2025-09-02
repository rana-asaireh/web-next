'use client';

import {FieldValues, FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbBlockquoteMessage, KbModal} from '@bloovo/web-core/ui';
import {removeEmptyFields} from '@bloovo/web-core/utils';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ILookupModalDefaultProps} from '@settings/_lib/models/lookups.interface';
import {useParams} from 'next/navigation';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import useDropdownItemActions from '@settings/_lib/hooks/use-dropdown-item-actions';
import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import LookupsFormModalFooter from '../lookups-form-modal-footer/lookups-form-modal-footer';

const AddLookupsItemForm = ({
	close,
	t,
	formInputsSchema,
	SubmitFormComponent,
	opened,
	lookupType,
	title,
	normalizeLookupValue
}: ILookupModalDefaultProps): React.ReactNode => {
	const {lookupValue} = useParams() ?? {};
	const schemaForm = formInputsSchema({
		t,
		lookupType: lookupType as string
	});
	const {addItem, loading, error} = useDropdownItemActions({
		t,
		close,
		schema: schemaForm,
		normalizeValue: normalizeLookupValue
	});

	const methods = useZodForm({
		inputSchema: schemaForm
	});

	const handleAddLookupItem = async (
		fieldData: FieldValues
	): Promise<void> => {
		removeEmptyFields({data: fieldData});
		await addItem({fieldData});
	};

	return (
		<FormProvider {...methods}>
			<KbModal
				modalSchema={{
					size: 'md',
					disabled: loading,
					submitLabel: t('submit'),
					closeLabel: t('cancel'),
					closeIcon: true,
					title: t('create_new', {
						value: t(
							title ||
								normalizeString({
									text: lookupValue as string
								})
						)
					}),
					footer: (
						<LookupsFormModalFooter
							onClose={close}
							onSubmit={methods.handleSubmit(
								handleAddLookupItem,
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
					handleAddLookupItem,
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

export default AddLookupsItemForm;
