import {IconFile} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import useDocumentsList from '@jobs/_lib/components/card-actions/hooks/use-documents-list';
import {useTranslations} from 'next-intl';
import ViewDocumentsListModal from '@jobs/_lib/components/view-documents-list/view-documents-list-modal';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';

const ViewDocumentsList = ({
	applicationId
}: {
	applicationId?: string;
}): React.ReactNode => {
	const {openDocumentsModal, opened, closeDocumentsModal} =
		useDocumentsList();
	const t = useTranslations('jobs');

	return (
		<>
			<KbProtectedButton
				requiredPermissions={[
					USER_PERMISSIONS.JOB_APPLICATION_VIEW_DOCUMENTS
				]}
				allowedUserTypes={[USER_TYPE.ADMIN]}
			>
				<KbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconFile}
					onClick={openDocumentsModal}
					tooltipTitle={t('view_documents')}
				/>
			</KbProtectedButton>
			<ViewDocumentsListModal
				applicationId={applicationId}
				opened={opened}
				closeDocumentsModal={closeDocumentsModal}
			/>
		</>
	);
};

export default ViewDocumentsList;
