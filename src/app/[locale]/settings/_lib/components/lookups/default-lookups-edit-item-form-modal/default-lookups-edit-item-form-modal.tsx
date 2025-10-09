'use client';

import {FieldValues, FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ILookupModalDefaultProps} from '@settings/_lib/models/lookups.interface';
import useLookupItemActions from '@settings/_lib/hooks/use-lookup-item-actions';
import {SHOW_ON_MAP_KEY} from '@settings/_lib/constants/lookups.constant';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import DefaultLookupsSubmitForm from '../default-lookups-submit-form/default-lookups-submit-form';

const DefaultEditLookupsItemFormModal = ({
	close,
	t,
	formInputsSchema,
	SubmitLookupFormComponent,
	opened,
	item,
	lookupType,
	normalizeLookupValue,
	selectedItemId,
	searchParams
}: ILookupModalDefaultProps): React.ReactNode => {
	const schemaForm = formInputsSchema({
		t,
		lookupType: lookupType as LookupsType
	});
	const {editItem, loading, error} = useLookupItemActions({
		item,
		schema: schemaForm,
		normalizeValue: normalizeLookupValue,
		selectedItemId,
		searchParams,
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
					submitLabel: t('save_changes'),
					closeLabel: t('close'),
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
				<DefaultLookupsSubmitForm
					schemaForm={schemaForm}
					SubmitLookupFormComponent={SubmitLookupFormComponent}
					error={error}
				/>
			</KbModal>
		</FormProvider>
	);
};

export default DefaultEditLookupsItemFormModal;
