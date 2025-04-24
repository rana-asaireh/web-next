import {IconFile} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import JbCardActionButton from '@core/ui/components/jb-card-action-button/jb-card-action-button';
import useDocumentsList from '@jobs/_lib/components/card-actions/hooks/use-documents-list';
import {useTranslations} from 'next-intl';
import ViewDocumentsListModal from '@jobs/_lib/components/view-documents-list/view-documents-list-modal';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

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
			<JbCardActionButton
				color={LAYOUT_COLORS.HEADING}
				icon={IconFile}
				onClick={openDocumentsModal}
				tooltipTitle={t('view_documents')}
				permissions={[USER_PERMISSIONS.VIEW_DOCUMENTS]}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			/>
			<ViewDocumentsListModal
				applicationId={applicationId}
				opened={opened}
				closeDocumentsModal={closeDocumentsModal}
			/>
		</>
	);
};

export default ViewDocumentsList;
