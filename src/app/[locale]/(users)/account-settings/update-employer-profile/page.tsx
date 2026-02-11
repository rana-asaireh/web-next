import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {UpdateEmployerProfile} from '@users/_lib/components/account-settings/update-employer-profile';

const UpdateEmployerProfilePage = (): ReactNode => {
	return (
		<Stack>
			<UpdateEmployerProfile />
		</Stack>
	);
};

export default UpdateEmployerProfilePage;
