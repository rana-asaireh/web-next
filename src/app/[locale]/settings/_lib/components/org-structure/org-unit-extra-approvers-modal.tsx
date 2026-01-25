import {ReactNode} from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IOrgUnitExtraApproversModalProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useOrgUnitExtraApprovers} from '@settings/_lib/hooks/organization-settings/org-structure/use-org-unit-extra-approvers';
import {FormProvider} from 'react-hook-form';
import OrgUnitExtraApproversForm from './org-unit-extra-approvers-form';

const OrgUnitExtraApproversModal = ({
	opened,
	orgId,
	initialApprovers,
	onClose
}: IOrgUnitExtraApproversModalProps): ReactNode => {
	const {methods, fields, counterValue, handleIncrement, handleDecrement, handleSubmit, t} = useOrgUnitExtraApprovers(
		{
			orgId,
			initialApprovers,
			onClose
		}
	);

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
						fields={fields}
						t={t}
						orgId={orgId}
						counterValue={counterValue}
						handleIncrement={handleIncrement}
						handleDecrement={handleDecrement}
					/>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default OrgUnitExtraApproversModal;
