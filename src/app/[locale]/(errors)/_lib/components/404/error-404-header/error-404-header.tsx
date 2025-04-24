import {Container, Group} from '@mantine/core';
import JbLogo from '@/core/ui/components/jb-logo/jb-logo';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {ROUTES} from '@auth/_lib/constants/constants';
import Error404HeaderActionBar from './error-404-header-action-bar';

const Error404Header: React.FC = () => {
	return (
		<Container size="xl" pt="xl">
			<Group justify="space-between" align="center">
				<JbLink href={ROUTES.LOGIN}>
					<JbLogo />
				</JbLink>
				<Error404HeaderActionBar />
			</Group>
		</Container>
	);
};

export default Error404Header;
