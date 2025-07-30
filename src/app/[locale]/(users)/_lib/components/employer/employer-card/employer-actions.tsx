import {Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IEmployer} from '@users/_lib/models/employers.interface';
import {getActivationButtonSchema} from '@users/_lib/utils/employers-filter-schema';
import useEmployerActions from '@users/_lib/components/employer/employer-card/hooks/use-employer-actions';
import {KbButton, KbModal} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import useCompanyData from '@users/_lib/hooks/use-company-data';

const EmployerActions = ({
	employer,
	queryString
}: {
	employer: IEmployer;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('employer');
	const {isActive, translations} = employer;
	const {getTranslatedCompanyName} = useCompanyData();
	const companyName = getTranslatedCompanyName({
		companyName: translations
	});
	const {
		handleActivationModal,
		isActivationModalOpen,
		handleEmployerActivation,
		isLoadingAction
	} = useEmployerActions({t, queryString, employer});

	return (
		<Flex gap="sm" justify="flex-end">
			{!isActive && (
				<KbButton
					schema={getActivationButtonSchema({
						t
					})}
					onClick={handleActivationModal}
				/>
			)}
			<KbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					title: t('activation_employer')
				}}
				isModalFooterDisabled={isLoadingAction}
				opened={isActivationModalOpen}
				setOpened={handleActivationModal}
				onSubmitClick={handleEmployerActivation}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<Text>
					{t('activation_employer_message', {
						companyName
					})}
				</Text>
			</KbModal>
		</Flex>
	);
};

export default EmployerActions;
