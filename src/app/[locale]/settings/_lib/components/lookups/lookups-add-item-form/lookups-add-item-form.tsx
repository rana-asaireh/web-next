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
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {LookupsType} from '@settings/_lib/models/lookups.type';

const AddLookupsItemForm = ({
	close,
	t,
	formInputsSchema,
	SubmitLookupFormComponent,
	opened,
	lookupType,
	title,
	normalizeLookupValue,
	modalHeaderTranslationKey
}: ILookupModalDefaultProps): React.ReactNode => {
	const schemaForm = formInputsSchema({
		t,
		lookupType: lookupType as LookupsType
	});
	const {addItem, loading, error} = useLookupItemActions({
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
						value: t(title || modalHeaderTranslationKey || '')
					}),
					growSubmitButtons: false
				}}
				isModalFooterDisabled={loading}
				opened={opened}
				setOpened={close}
				onCloseModal={close}
				onSubmitClick={methods.handleSubmit(
					handleAddLookupItem,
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

export default AddLookupsItemForm;
