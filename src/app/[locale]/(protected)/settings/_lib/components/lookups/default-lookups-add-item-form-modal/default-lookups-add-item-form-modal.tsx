'use client';

import {FieldValues, FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ILookupModalDefaultProps} from '@settings/_lib/models/lookups.interface';
import useLookupItemActions from '@settings/_lib/components/lookups/hooks/use-lookup-item-actions';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import DefaultLookupsSubmitForm from '../default-lookups-submit-form/default-lookups-submit-form';

const DefaultAddLookupsItemFormModal = ({
	close,
	t,
	formInputsSchema,
	SubmitLookupFormComponent,
	opened,
	lookupType,
	title,
	modalHeaderTranslationKey,
	normalizeLookupValue,
	selectedItemId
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
		inputSchema: schemaForm,
		validateDependencyFields: true
	});

	const resetForm = () => {
		methods.reset();
	};

	const handleCloseModal = () => {
		resetForm();
		close();
	};

	const handleAddLookupItem = async (fieldData: FieldValues): Promise<void> => {
		await addItem({
			fieldData: {
				...fieldData,
				...(selectedItemId && {country_id: selectedItemId})
			}
		});
		resetForm();
	};

	return (
		<FormProvider {...methods}>
			<KbModal
				modalSchema={{
					disabled: loading,
					submitLabel: t('submit'),
					closeLabel: t('close'),
					closeIcon: true,
					title: t('create_new', {
						value: t(title || modalHeaderTranslationKey || '')
					}),
					growSubmitButtons: false
				}}
				isModalFooterDisabled={loading}
				opened={opened}
				setOpened={handleCloseModal}
				onCloseModal={handleCloseModal}
				onSubmitClick={methods.handleSubmit(handleAddLookupItem, handleFormErrors)}
				allowedUserTypes={[]}
			>
				<DefaultLookupsSubmitForm
					schemaForm={schemaForm}
					SubmitLookupFormComponent={SubmitLookupFormComponent}
					error={error}
				/>
			</KbModal>
		</FormProvider>
	);
};

export default DefaultAddLookupsItemFormModal;
