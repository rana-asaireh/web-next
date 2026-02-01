import {ReactNode} from 'react';
import {Flex} from '@mantine/core';
import {UpdateEmployerProfile} from '@users/_lib/components/account-settings/update-employer-profile';

const UpdateEmployerProfilePage = (): ReactNode => {
	return (
		<Flex direction="column" gap="lg" maw={1000}>
			<UpdateEmployerProfile />
		</Flex>
	);
};

export default UpdateEmployerProfilePage;
