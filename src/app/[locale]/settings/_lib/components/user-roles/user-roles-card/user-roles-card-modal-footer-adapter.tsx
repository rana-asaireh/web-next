import {ReactNode} from 'react';

import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';

export interface IUserRolesCardModalFooterAdapterProps {
	onCloseModal?: () => void;
	onSubmitClick?: () => void;
	submitLabel?: ReactNode;
	loading?: boolean;
	isDanger?: boolean;
}

export const createUserRolesCardModalFooterAdapter = (
	requiredPermissionsDeleteRestore: string[]
): ((props: IUserRolesCardModalFooterAdapterProps) => ReactNode) => {
	const UserRolesCardModalFooterAdapter = ({
		onCloseModal,
		onSubmitClick,
		submitLabel,
		loading,
		isDanger
	}: IUserRolesCardModalFooterAdapterProps): ReactNode => {
		return (
			<KbModalFooter
				{...{
					children: <></>,
					modalSchema: {
						submitLabel,
						type: isDanger ? 'danger' : 'submit'
					},
					opened: false,
					isModalFooterDisabled: loading,
					requiredPermissions: requiredPermissionsDeleteRestore,
					allowedUserTypes: [],
					setOpened: (_opened: boolean) => undefined,
					onCloseModal,
					onSubmitClick
				}}
			/>
		);
	};

	UserRolesCardModalFooterAdapter.displayName =
		'UserRolesCardModalFooterAdapter';

	return UserRolesCardModalFooterAdapter;
};
