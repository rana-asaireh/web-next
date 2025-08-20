'use client';

import {FieldValues, FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbModal} from '@bloovo/web-core/ui';
import {removeEmptyFields} from '@bloovo/web-core/utils';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getLookupSchemaForm} from '@settings/_lib/utils/lookups-schema';
import LookupSubmitForm from '../lookup-submit-form/lookup-submit-form';
import {ILookupModalDefaultProps} from '@settings/_lib/models/lookups.interface';

const EditLookupItemForm = ({
	close,
	t,
	opened
}: ILookupModalDefaultProps): React.ReactNode => {
	const schemaForm = getLookupSchemaForm({t}); //TODO: to be replaced in next pr by config schema
	const handleAddLocation = async (fieldData: FieldValues): Promise<void> => {
		removeEmptyFields({data: fieldData});
	};
	const methods = useZodForm({
		inputSchema: schemaForm
	});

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
				opened={opened}
				setOpened={close}
				onSubmitClick={methods.handleSubmit(
					handleAddLocation,
					handleFormErrors
				)}
				allowedUserTypes={[USER_TYPE.ADMIN]}
			>
				{/* TODO: to be replaced in next pr by config form */}
				<LookupSubmitForm schemaForm={schemaForm} />
			</KbModal>
		</FormProvider>
	);
};

export default EditLookupItemForm;
