import {ReactNode} from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IOrgUnitExtraApproversModalProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useOrgUnitExtraApprovers} from '@settings/_lib/hooks/organization-settings/org-structure/use-org-unit-extra-approvers';
import {Control, FieldValues, FormProvider, UseFormSetValue} from 'react-hook-form';
import OrgUnitExtraApproversForm from './org-unit-extra-approvers-form';

const OrgUnitExtraApproversModal = ({
	opened,
	orgId,
	initialApprovers,
	onClose
}: IOrgUnitExtraApproversModalProps): ReactNode => {
	const {methods, handleSubmit, t} = useOrgUnitExtraApprovers({
		orgId,
		initialApprovers,
		onClose
	});

	const {isSubmitting} = methods.formState;

	return (
		<KbModal
			opened={opened}
			onCloseModal={onClose}
			isModalFooterDisabled={isSubmitting}
			modalSchema={{
				title: t('add_extra_approvers'),
				submitLabel: t('update'),
				disabled: isSubmitting,
				closeLabel: t('cancel')
			}}
			onSubmitClick={handleSubmit}
		>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit}>
					<OrgUnitExtraApproversForm
						control={methods.control as unknown as Control<FieldValues>}
						setValue={methods.setValue as unknown as UseFormSetValue<FieldValues>}
						t={t}
					/>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default OrgUnitExtraApproversModal;
