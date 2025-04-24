import JbModal from '@core/ui/components/jb-modal/jb-modal';
import {Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IEmployer} from '@users/_lib/models/employers.interface';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {getActivationButtonSchema} from '@users/_lib/utils/employers-filter-schema';
import useEmployerActions from '@users/_lib/components/employer/employer-card/hooks/use-employer-actions';

const EmployerActions = ({
	employer,
	queryString
}: {
	employer: IEmployer;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('employer');
	const {isActive, companyName} = employer;
	const {
		handleActivationModal,
		isActivationModalOpen,
		handleEmployerActivation,
		isLoadingAction
	} = useEmployerActions({t, queryString, employer});

	return (
		<Flex gap="sm" justify="flex-end">
			{!isActive && (
				<JbButton
					schema={getActivationButtonSchema({
						t
					})}
					onClick={handleActivationModal}
				/>
			)}
			<JbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					title: t('activation_employer')
				}}
				isModalFooterDisabled={isLoadingAction}
				opened={isActivationModalOpen}
				setOpened={handleActivationModal}
				onSubmitClick={handleEmployerActivation}
			>
				<Text>
					{t('activation_employer_message', {
						companyName
					})}
				</Text>
			</JbModal>
		</Flex>
	);
};

export default EmployerActions;
